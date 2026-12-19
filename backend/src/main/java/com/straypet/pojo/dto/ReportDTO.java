package com.straypet.pojo.dto;

import lombok.Data;

/**
 * 流浪动物上报 DTO
 */
@Data
public class ReportDTO {

    /** 猫 / 狗 */
    private String species;

    private String location;

    private String description;

    /** 照片路径 */
    private String image;
}
