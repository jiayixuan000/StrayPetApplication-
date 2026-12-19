package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 提交领养申请 DTO
 */
@Data
public class AdoptionApplyDTO {

    @NotNull(message = "动物不能为空")
    private Long animalId;

    /** 宿舍 / 居住情况 */
    private String dormitory;

    /** 养宠经验 */
    private String experience;

    /** 承诺不弃养 0/1 */
    private Integer promise;
}
