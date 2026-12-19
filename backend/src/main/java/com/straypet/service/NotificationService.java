package com.straypet.service;

import com.straypet.pojo.entity.Notification;

import java.util.List;

/**
 * 消息通知服务
 */
public interface NotificationService {

    /** 我的消息（按时间倒序） */
    List<Notification> list();

    /** 未读数量 */
    Long unreadCount();

    /** 标记已读 */
    void markRead(Long id);

    /** 发送站内通知（供审核 / 接单 / 回访等业务联动调用） */
    void send(Long userId, String title, String content, String type);
}
