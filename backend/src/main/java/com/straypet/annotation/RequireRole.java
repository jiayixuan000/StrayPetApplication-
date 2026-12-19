package com.straypet.annotation;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

import com.straypet.common.enumeration.RoleEnum;

/**
 * 角色校验注解（仿苍穹外卖自定义注解 + AOP 的架构手法）
 * 标注在 Controller 方法上，由 RequireRoleAspect 统一校验，
 * 替代散落在业务代码中的 requireRole 判断
 */
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface RequireRole {

    /** 允许访问的角色列表 */
    RoleEnum[] value();
}
