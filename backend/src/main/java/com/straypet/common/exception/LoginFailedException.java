package com.straypet.common.exception;

/**
 * 登录失败异常（仿苍穹外卖 LoginFailedException）
 */
public class LoginFailedException extends BaseException {

    public LoginFailedException() {
        super(500, "用户名或密码错误");
    }
}
