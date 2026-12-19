package com.straypet.aspect;

import com.straypet.annotation.RequireRole;
import com.straypet.common.context.BaseContext;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.exception.BaseException;
import com.straypet.mapper.UserMapper;
import com.straypet.pojo.entity.User;
import lombok.RequiredArgsConstructor;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Before;
import org.springframework.stereotype.Component;

/**
 * 角色校验切面（AOP 统一处理思想）
 * 拦截所有标注 @RequireRole 的方法，统一完成"登录 + 角色"双重校验
 */
@Aspect
@Component
@RequiredArgsConstructor
public class RequireRoleAspect {

    private final UserMapper userMapper;

    @Before("@annotation(requireRole)")
    public void checkRole(RequireRole requireRole) {
        Long userId = BaseContext.getCurrentId();
        if (userId == null) {
            throw new BaseException(401, "未登录");
        }
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BaseException(401, "用户不存在");
        }
        for (RoleEnum allowed : requireRole.value()) {
            if (allowed.getCode().equals(user.getRole())) {
                return;
            }
        }
        throw new BaseException(403, "无权限");
    }
}
