package com.straypet.pojo.entity;

import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 回访记录实体（t_follow_up）
 */
@Data
@TableName("t_follow_up")
public class FollowUp {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 对应领养申请 id */
    private Long adoptionId;

    /** 1 一周 2 一月 3 三月 */
    private Integer round;

    private String content;

    private String image;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
