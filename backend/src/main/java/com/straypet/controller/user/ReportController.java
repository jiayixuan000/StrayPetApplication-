package com.straypet.controller.user;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.dto.ReportDTO;
import com.straypet.pojo.dto.StatusDTO;
import com.straypet.pojo.entity.Report;
import com.straypet.service.ReportService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 用户端流浪上报接口：学生上报 + 志愿者接单处理
 */
@RestController
@RequestMapping("/api/report")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    /** 学生：提交流浪动物上报 */
    @PostMapping
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER})
    public Result<Report> create(@RequestBody @Valid ReportDTO dto) {
        return Result.success(reportService.create(dto));
    }

    /** 学生：我的上报记录 */
    @GetMapping("/mine")
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER})
    public Result<List<Report>> mine() {
        return Result.success(reportService.mine());
    }

    /** 志愿者：全部上报（可按状态筛选） */
    @GetMapping
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<List<Report>> all(@RequestParam(required = false) String status) {
        return Result.success(reportService.all(status));
    }

    /** 志愿者：接单救助（防并发抢单） */
    @PutMapping("/{id}/accept")
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Report> accept(@PathVariable Long id) {
        return Result.success(reportService.accept(id));
    }

    /** 志愿者：修改上报状态（已完成等） */
    @PutMapping("/{id}/status")
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Report> changeStatus(@PathVariable Long id, @RequestBody @Valid StatusDTO dto) {
        return Result.success(reportService.changeStatus(id, dto));
    }
}
