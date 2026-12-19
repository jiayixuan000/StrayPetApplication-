package com.straypet.controller.admin;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.vo.StatsVO;
import com.straypet.service.StatsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 管理端数据统计接口
 */
@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class AdminStatsController {

    private final StatsService statsService;

    /** 管理员：数据统计看板 */
    @GetMapping
    @RequireRole({RoleEnum.ADMIN})
    public Result<StatsVO> stats() {
        return Result.success(statsService.stats());
    }
}
