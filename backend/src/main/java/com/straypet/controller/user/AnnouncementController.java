package com.straypet.controller.user;

import com.straypet.common.result.Result;
import com.straypet.pojo.entity.Announcement;
import com.straypet.service.AnnouncementService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 公告浏览接口（公开，首页轮播）
 */
@RestController
@RequestMapping("/api/announcement")
@RequiredArgsConstructor
public class AnnouncementController {

    private final AnnouncementService announcementService;

    /** 公告列表（公开） */
    @GetMapping
    public Result<List<Announcement>> list() {
        return Result.success(announcementService.list());
    }
}
