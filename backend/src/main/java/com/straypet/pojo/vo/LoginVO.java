package com.straypet.pojo.vo;

import lombok.Data;

/**
 * 登录成功视图对象（token + 用户公开信息）
 */
@Data
public class LoginVO {

    private String token;

    private Long id;

    private String username;

    private String nickname;

    private Integer role;

    private String avatar;

    private String phone;

    private String email;
}
