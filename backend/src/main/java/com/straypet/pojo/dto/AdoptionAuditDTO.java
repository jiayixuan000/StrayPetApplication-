package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * 领养申请审核 DTO（audit：通过 / 驳回）
 */
@Data
public class AdoptionAuditDTO {

    @NotBlank(message = "审核结论不能为空")
    private String audit;

    /** 驳回理由 */
    private String rejectReason;
}
