package com.straypet.pojo.entity;

import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 流浪动物上报实体（t_report）
 */
@Data
@TableName("t_report")
public class Report {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long userId;

    /** 猫 / 狗 */
    private String species;

    private String location;

    private String description;

    /** 照片路径 */
    private String image;

    /** 待处理 / 已接单 / 已完成 */
    private String status;

    /** 接单志愿者 id */
    private Long volunteerId;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
