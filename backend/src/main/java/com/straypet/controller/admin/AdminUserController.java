package com.straypet.controller.admin;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.dto.RoleDTO;
import com.straypet.pojo.dto.UserStatusDTO;
import com.straypet.pojo.entity.User;
import com.straypet.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 管理端用户管理接口（仿苍穹外卖 admin 分包，仅管理员可访问）
 */
@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class AdminUserController {

    private final UserService userService;

    /** 管理员：用户列表 */
    @GetMapping
    @RequireRole({RoleEnum.ADMIN})
    public Result<List<User>> list() {
        return Result.success(userService.list());
    }

    /** 管理员：开通志愿者 / 修改角色 */
    @PutMapping("/{id}/role")
    @RequireRole({RoleEnum.ADMIN})
    public Result<User> setRole(@PathVariable Long id, @RequestBody @Valid RoleDTO dto) {
        return Result.success(userService.setRole(id, dto));
    }

    /** 管理员：封禁 / 解封 */
    @PutMapping("/{id}/status")
    @RequireRole({RoleEnum.ADMIN})
    public Result<User> setStatus(@PathVariable Long id, @RequestBody @Valid UserStatusDTO dto) {
        return Result.success(userService.setStatus(id, dto));
    }
}
