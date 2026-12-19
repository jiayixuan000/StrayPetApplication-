package com.straypet.service;

import com.straypet.pojo.dto.ProfileDTO;
import com.straypet.pojo.dto.RoleDTO;
import com.straypet.pojo.dto.UserStatusDTO;
import com.straypet.pojo.entity.User;

import java.util.List;

/**
 * 用户服务：个人信息 + 管理员用户管理
 */
public interface UserService {

    /** 我的信息（不含密码） */
    User me();

    /** 修改个人信息（仅修改传入字段） */
    User updateProfile(ProfileDTO dto);

    /** 管理员：用户列表 */
    List<User> list();

    /** 管理员：开通志愿者 / 修改角色 */
    User setRole(Long id, RoleDTO dto);

    /** 管理员：封禁 / 解封 */
    User setStatus(Long id, UserStatusDTO dto);
}
