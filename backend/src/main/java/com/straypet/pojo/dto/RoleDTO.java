package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 修改用户角色 DTO（role：0 学生 1 志愿者 2 管理员）
 */
@Data
public class RoleDTO {

    @NotNull(message = "角色不能为空")
    private Integer role;
}
