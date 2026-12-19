package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * 通用状态变更 DTO（动物状态 / 上报状态共用）
 */
@Data
public class StatusDTO {

    @NotBlank(message = "状态不能为空")
    private String status;
}
