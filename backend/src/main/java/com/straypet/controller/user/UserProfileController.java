package com.straypet.controller.user;

import com.straypet.common.result.Result;
import com.straypet.pojo.dto.ProfileDTO;
import com.straypet.pojo.entity.User;
import com.straypet.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * 个人信息接口（登录用户）
 */
@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserProfileController {

    private final UserService userService;

    /** 我的信息 */
    @GetMapping("/me")
    public Result<User> me() {
        return Result.success(userService.me());
    }

    /** 修改个人信息（仅修改传入字段） */
    @PutMapping("/profile")
    public Result<User> updateProfile(@RequestBody ProfileDTO dto) {
        return Result.success(userService.updateProfile(dto));
    }
}
