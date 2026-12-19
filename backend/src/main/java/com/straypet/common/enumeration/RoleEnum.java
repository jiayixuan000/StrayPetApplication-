package com.straypet.common.enumeration;

import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * 用户角色枚举（替代魔法值 0/1/2，
 */
@Getter
@AllArgsConstructor
public enum RoleEnum {

    STUDENT(0, "学生"),
    VOLUNTEER(1, "志愿者"),
    ADMIN(2, "管理员");

    private final Integer code;
    private final String desc;

    /** 由角色编码反查枚举 */
    public static RoleEnum of(Integer code) {
        if (code == null) return null;
        for (RoleEnum r : values()) {
            if (r.code.equals(code)) return r;
        }
        return null;
    }
}
