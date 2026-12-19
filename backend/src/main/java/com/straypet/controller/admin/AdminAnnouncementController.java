package com.straypet.controller.admin;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.dto.AnnouncementDTO;
import com.straypet.pojo.entity.Announcement;
import com.straypet.service.AnnouncementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * 管理端公告维护接口（仿苍穹外卖 admin 分包，仅管理员可访问）
 */
@RestController
@RequestMapping("/api/announcement")
@RequiredArgsConstructor
public class AdminAnnouncementController {

    private final AnnouncementService announcementService;

    /** 管理员：新增公告 */
    @PostMapping
    @RequireRole({RoleEnum.ADMIN})
    public Result<Announcement> create(@RequestBody @Valid AnnouncementDTO dto) {
        return Result.success(announcementService.create(dto));
    }

    /** 管理员：编辑公告 */
    @PutMapping("/{id}")
    @RequireRole({RoleEnum.ADMIN})
    public Result<Announcement> update(@PathVariable Long id, @RequestBody @Valid AnnouncementDTO dto) {
        return Result.success(announcementService.update(id, dto));
    }

    /** 管理员：删除公告 */
    @DeleteMapping("/{id}")
    @RequireRole({RoleEnum.ADMIN})
    public Result<Void> delete(@PathVariable Long id) {
        announcementService.delete(id);
        return Result.success();
    }
}
