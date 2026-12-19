package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 动物档案审核 DTO（audit：1 通过 / 2 下架）
 */
@Data
public class AuditDTO {

    @NotNull(message = "审核结论不能为空")
    private Integer audit;
}
