package com.straypet.interceptor;

import com.straypet.common.constant.JwtClaimsConstant;
import com.straypet.common.context.BaseContext;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.properties.JwtProperties;
import com.straypet.common.utils.JwtUtil;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

/**
 * JWT 令牌校验拦截器
 * 1) 公开接口白名单放行（登录/注册/公开浏览）
 * 2) 解析 Authorization: Bearer {jwt} -> userId
 * 3) 校验用户存在与封禁状态，通过后写入 BaseContext
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class JwtTokenInterceptor implements HandlerInterceptor {

    private final JwtProperties jwtProperties;
    private final com.straypet.mapper.UserMapper userMapper;

    /**
     * 公开接口白名单：
     * POST 登录/注册；GET 首页档案列表与详情、公告、科普、上传文件静态访问
     * 注意：/api/animal/mine、/api/animal/pending 不在白名单（需登录 + 角色）
     */
    private static boolean isPublic(String method, String uri) {
        return (method.equals("POST") && (uri.equals("/api/auth/login") || uri.equals("/api/auth/register")))
                || (method.equals("GET")
                        && (uri.equals("/api/animal") || uri.matches("/api/animal/\\d+")
                                || uri.equals("/api/announcement")
                                || uri.equals("/api/knowledge") || uri.matches("/api/knowledge/\\d+")
                                || uri.startsWith("/api/files")));
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws Exception {
        String method = request.getMethod();
        String uri = request.getRequestURI();
        // OPTIONS 预检请求直接放行（CORS）
        if (method.equals("OPTIONS")) return true;

        // 公开接口：不强制要求登录，但若携带了有效令牌仍解析出 userId（供"志愿者查看未审核详情"等场景）
        if (isPublic(method, uri)) {
            fillContextIfTokenPresent(request);
            return true;
        }

        String token = request.getHeader("Authorization");
        if (token != null && token.startsWith("Bearer ")) token = token.substring(7);

        Long userId;
        try {
            Claims claims = JwtUtil.parseJWT(jwtProperties.getSecretKey(), token);
            userId = Long.valueOf(claims.get(JwtClaimsConstant.USER_ID).toString());
        } catch (Exception e) {
            return reject(response, 401, "未登录或登录已过期");
        }

        com.straypet.pojo.entity.User user = userMapper.selectById(userId);
        if (user == null) {
            return reject(response, 401, "用户不存在");
        }
        if (RoleEnum.of(user.getRole()) == null) {
            // 防御：未知角色一律拒绝
            return reject(response, 403, "无权限");
        }
        if (user.getStatus() != null && user.getStatus() == 1) {
            return reject(response, 403, "账号已被封禁");
        }

        BaseContext.setCurrentId(userId);
        return true;
    }

    /** 公开接口路径上若携带有效 JWT，仍然填充当前用户上下文（失败静默忽略） */
    private void fillContextIfTokenPresent(HttpServletRequest request) {
        String token = request.getHeader("Authorization");
        if (token == null || token.isBlank()) return;
        if (token.startsWith("Bearer ")) token = token.substring(7);
        try {
            Claims claims = JwtUtil.parseJWT(jwtProperties.getSecretKey(), token);
            Long userId = Long.valueOf(claims.get(JwtClaimsConstant.USER_ID).toString());
            com.straypet.pojo.entity.User user = userMapper.selectById(userId);
            if (user != null && (user.getStatus() == null || user.getStatus() == 0)) {
                BaseContext.setCurrentId(userId);
            }
        } catch (Exception ignored) {
        }
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response,
            Object handler, Exception ex) {
        BaseContext.clear();
    }

    private boolean reject(HttpServletResponse response, int code, String msg) throws Exception {
        response.setStatus(code == 401 ? 401 : 403);
        response.setContentType("application/json;charset=UTF-8");
        response.getWriter().write("{\"code\":" + code + ",\"msg\":\"" + msg + "\"}");
        return false;
    }
}
