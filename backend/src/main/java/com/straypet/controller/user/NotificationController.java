package com.straypet.controller.user;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.entity.Notification;
import com.straypet.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 消息通知接口
 */
@RestController
@RequestMapping("/api/notification")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

    /** 我的消息通知 */
    @GetMapping
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<List<Notification>> list() {
        return Result.success(notificationService.list());
    }

    /** 未读数量（驱动角标） */
    @GetMapping("/unreadCount")
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Map<String, Object>> unreadCount() {
        Map<String, Object> data = new HashMap<>();
        data.put("count", notificationService.unreadCount());
        return Result.success(data);
    }

    /** 标记已读 */
    @PutMapping("/{id}/read")
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Void> read(@PathVariable Long id) {
        notificationService.markRead(id);
        return Result.success();
    }
}
