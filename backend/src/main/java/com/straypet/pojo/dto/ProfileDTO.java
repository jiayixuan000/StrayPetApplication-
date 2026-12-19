package com.straypet.pojo.dto;

import lombok.Data;

/**
 * 个人信息修改 DTO（仅修改传入字段）
 */
@Data
public class ProfileDTO {

    private String nickname;

    private String phone;

    private String email;

    private String avatar;
}
