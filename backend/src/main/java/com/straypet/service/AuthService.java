package com.straypet.service;

import com.straypet.pojo.dto.LoginDTO;
import com.straypet.pojo.dto.RegisterDTO;
import com.straypet.pojo.entity.User;
import com.straypet.pojo.vo.LoginVO;

/**
 * 认证服务：注册 / 登录（签发 JWT）
 */
public interface AuthService {

    /** 注册（默认学生角色） */
    User register(RegisterDTO dto);

    /** 登录，返回 JWT 令牌与用户信息 */
    LoginVO login(LoginDTO dto);
}
