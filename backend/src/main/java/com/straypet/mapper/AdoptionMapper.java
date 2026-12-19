package com.straypet.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.straypet.pojo.entity.Adoption;
import org.apache.ibatis.annotations.Mapper;

/**
 * 领养申请 Mapper
 */
@Mapper
public interface AdoptionMapper extends BaseMapper<Adoption> {
//为什么 Mapper 明明是空接口还能“被调用”?
    /*
    * 原理：启动时动态生成实现类

Spring Boot 启动
   ↓
@Mapper 扫描到 NotificationMapper 接口
   ↓
MyBatis 为它用【动态代理】造一个实现类（Proxy）
   ↓
里面真真切切生成了 17 个方法：insert、selectById、selectList、
selectPage、updateById、deleteById、selectCount……
   ↓
这个代理对象注册进 Spring 容器
   ↓
NotificationServiceImpl 构造时被注入的就是这个代理对象
    * */
    /*
    *空接口 ≠ 空对象。接口只是“方法签名清单”，MyBatis 在启动时拿着清单 + @TableName("t_notification") + resultMap 映射，
    * 替你把 17 个方法的 SQL 都生成好了。你调 selectList(...)，代理拦截这次调用 → 把 Wrapper
    * 条件拼成 SELECT id,user_id,title,… FROM t_notification WHERE user_id = ? → 执行 → 按 resultMap
    * 映射回 Notification 对象列表。
XML 里写的 BaseResultMap 就在这时被用上：is_read 列 → isRead 属性。
    * */
}
