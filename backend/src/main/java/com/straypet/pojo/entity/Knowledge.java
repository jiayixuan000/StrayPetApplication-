package com.straypet.pojo.entity;

import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 养宠科普实体（t_knowledge）
 */
@Data
@TableName("t_knowledge")
public class Knowledge {

    @TableId(type = IdType.AUTO)
    private Long id;

    private String title;

    /** TNR / 喂养 / 弃养 / 公约 */
    private String category;

    private String content;

    /** 科普视频地址 */
    private String videoUrl;

    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
