package com.straypet.common.context;

/**
 * 当前登录用户上下文
 * 拦截器解析 JWT 后写入 userId，Service / Aspect 层随时取用
 */
public class BaseContext {

    private static final ThreadLocal<Long> CURRENT_ID = new ThreadLocal<>();

    public static void setCurrentId(Long id) {
        CURRENT_ID.set(id);
    }

    public static Long getCurrentId() {
        return CURRENT_ID.get();
    }

    public static void clear() {
        CURRENT_ID.remove();
    }
}
