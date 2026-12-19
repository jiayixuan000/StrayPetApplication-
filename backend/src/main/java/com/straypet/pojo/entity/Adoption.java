package com.straypet.pojo.entity;

import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 领养申请实体（t_adoption）
 */
@Data
@TableName("t_adoption")
public class Adoption {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long animalId;

    private Long userId;

    /** 宿舍 / 居住情况 */
    private String dormitory;

    /** 养宠经验 */
    private String experience;

    /** 承诺不弃养 0/1 */
    private Integer promise;

    /** 待审核 / 通过 / 驳回 */
    private String status;

    private String rejectReason;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
