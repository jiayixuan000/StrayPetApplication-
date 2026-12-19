package com.straypet.pojo.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * 动物档案新增 / 编辑 DTO
 */
@Data
public class AnimalDTO {

    @NotBlank(message = "名称不能为空")
    private String name;

    @NotBlank(message = "种类不能为空")
    private String species;

    private String age;

    private String gender;

    private String furColor;

    private String personality;

    private String rescueLocation;

    private Integer vaccine;

    private Integer deworming;

    private Integer neutered;

    private String description;

    private String status;

    /** 逗号分隔的图片路径 */
    private String photos;
}
