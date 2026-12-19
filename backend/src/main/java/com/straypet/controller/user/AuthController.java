package com.straypet.controller.user;

import com.straypet.common.result.Result;
import com.straypet.pojo.dto.LoginDTO;
import com.straypet.pojo.dto.RegisterDTO;
import com.straypet.pojo.entity.User;
import com.straypet.pojo.vo.LoginVO;
import com.straypet.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 认证接口（公开）：注册 / 登录
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /** 注册（默认学生角色） */
    @PostMapping("/register")
    public Result<User> register(@RequestBody @Valid RegisterDTO dto) {
        return Result.success(authService.register(dto));
    }

    /** 登录，返回 JWT 与用户信息 */
    @PostMapping("/login")
    public Result<LoginVO> login(@RequestBody @Valid LoginDTO dto) {
        return Result.success(authService.login(dto));
    }
}
