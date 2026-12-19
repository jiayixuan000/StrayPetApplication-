package com.straypet.common.result;

import lombok.Data;

import java.io.Serializable;

/**
 * 统一响应结果类
 * 字段结构与原 ApiResponse 完全兼容：{code, msg, data}
 */
@Data
public class Result<T> implements Serializable {

    private Integer code;   // 200 成功；401 未登录；403 无权限；404 不存在；500 失败
    private String msg;
    private T data;

    public static <T> Result<T> success() {
        return success(null);
    }

    public static <T> Result<T> success(T data) {
        Result<T> r = new Result<>();
        r.code = 200;
        r.msg = "ok";
        r.data = data;
        return r;
    }

    public static <T> Result<T> error(Integer code, String msg) {
        Result<T> r = new Result<>();
        r.code = code;
        r.msg = msg;
        return r;
    }
}
