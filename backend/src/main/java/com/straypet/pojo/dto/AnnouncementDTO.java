package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * 公告新增 / 编辑 DTO
 */
@Data
public class AnnouncementDTO {

    @NotBlank(message = "标题不能为空")
    private String title;

    @NotBlank(message = "内容不能为空")
    private String content;

    private String image;

    /** 领养须知 / 救助通知 */
    private String type;
}
