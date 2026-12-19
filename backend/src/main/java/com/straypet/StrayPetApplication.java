package com.straypet;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.transaction.annotation.EnableTransactionManagement;

/**
 * 校园流浪动物救助平台后端启动类
 * 架构说明：仿苍穹外卖（sky-take-out）分层架构
 *   common    -> 公共模块（result / exception / context / properties / utils / enumeration / json）
 *   pojo      -> 数据对象（entity / dto / vo）
 *   mapper    -> MyBatis-Plus 数据访问层
 *   service   -> 业务逻辑层（接口 + impl 分离）
 *   controller-> 接口层（user 普通用户端 / admin 管理端分包）
 *   aspect    -> AOP 切面（@RequireRole 角色校验）
 */
@SpringBootApplication
@EnableTransactionManagement
public class StrayPetApplication {

    public static void main(String[] args) {
        SpringApplication.run(StrayPetApplication.class, args);
    }
}
