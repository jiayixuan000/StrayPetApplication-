package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.common.constant.JwtClaimsConstant;
import com.straypet.common.constant.MessageConstant;
import com.straypet.common.context.BaseContext;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.exception.BaseException;
import com.straypet.common.exception.LoginFailedException;
import com.straypet.common.properties.JwtProperties;
import com.straypet.common.utils.JwtUtil;
import com.straypet.common.utils.Md5Util;
import com.straypet.mapper.UserMapper;
import com.straypet.pojo.dto.LoginDTO;
import com.straypet.pojo.dto.RegisterDTO;
import com.straypet.pojo.entity.User;
import com.straypet.pojo.vo.LoginVO;
import com.straypet.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * 认证服务实现：注册 + 登录（JWT 无状态令牌，替代原内存 token）
 */
@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserMapper userMapper;
    private final JwtProperties jwtProperties;

    @Override
    public User register(RegisterDTO dto) {
        // 用户名唯一性校验
        Long count = userMapper.selectCount(new LambdaQueryWrapper<User>()
                .eq(User::getUsername, dto.getUsername()));
        if (count > 0) {
            throw new BaseException(500, MessageConstant.USERNAME_EXISTED);
        }
        User u = new User();
        u.setUsername(dto.getUsername());
        u.setPassword(Md5Util.md5(dto.getPassword()));
        u.setNickname(dto.getNickname() != null ? dto.getNickname() : dto.getUsername());
        u.setPhone(dto.getPhone());
        u.setEmail(dto.getEmail());
        u.setRole(RoleEnum.STUDENT.getCode());
        u.setStatus(0);
        userMapper.insert(u);
        u.setPassword(null);
        return u;
    }

    @Override
    public LoginVO login(LoginDTO dto) {
        User u = userMapper.selectOne(new LambdaQueryWrapper<User>()
                .eq(User::getUsername, dto.getUsername()));
        if (u == null || !u.getPassword().equals(Md5Util.md5(dto.getPassword()))) {
            throw new LoginFailedException();
        }
        if (u.getStatus() != null && u.getStatus() == 1) {
            throw new BaseException(403, MessageConstant.ACCOUNT_DISABLED);
        }
        // 签发 JWT（24h），载荷携带 userId
        Map<String, Object> claims = new HashMap<>();
        claims.put(JwtClaimsConstant.USER_ID, u.getId());
        String token = JwtUtil.createJWT(jwtProperties.getSecretKey(), jwtProperties.getTtl(), claims);

        LoginVO vo = new LoginVO();
        vo.setToken(token);
        vo.setId(u.getId());
        vo.setUsername(u.getUsername());
        vo.setNickname(u.getNickname());
        vo.setRole(u.getRole());
        vo.setAvatar(u.getAvatar());
        vo.setPhone(u.getPhone());
        vo.setEmail(u.getEmail());
        return vo;
    }
}
