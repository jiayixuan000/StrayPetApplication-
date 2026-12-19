package com.straypet.pojo.entity;

import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 动物档案实体（t_animal）
 */
@Data
@TableName("t_animal")
public class Animal {

    @TableId(type = IdType.AUTO)
    private Long id;

    private String name;

    /** 猫 / 狗 */
    private String species;

    private String age;

    /** 公 / 母 */
    private String gender;

    private String furColor;

    private String personality;

    /** 救助地点 */
    private String rescueLocation;

    /** 是否已打疫苗 0/1 */
    private Integer vaccine;

    /** 是否已驱虫 0/1 */
    private Integer deworming;

    /** 是否已绝育 0/1 */
    private Integer neutered;

    private String description;

    /** 待领养 / 救助中 / 已领养 */
    private String status;

    /** 逗号分隔的图片路径 */
    private String photos;

    private Long publisherId;

    /** 0 待审核 1 审核通过 2 已下架 */
    private Integer auditStatus;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
