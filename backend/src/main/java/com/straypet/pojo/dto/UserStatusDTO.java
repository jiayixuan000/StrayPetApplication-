package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 封禁 / 解封 DTO（status：0 正常 1 封禁）
 */
@Data
public class UserStatusDTO {

    @NotNull(message = "状态不能为空")
    private Integer status;
}
