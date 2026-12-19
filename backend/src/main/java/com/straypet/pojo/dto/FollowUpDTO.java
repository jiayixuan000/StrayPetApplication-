package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 添加回访记录 DTO
 */
@Data
public class FollowUpDTO {

    /** 1 一周 2 一月 3 三月 */
    @NotNull(message = "回访轮次不能为空")
    private Integer round;

    private String content;

    private String image;
}
