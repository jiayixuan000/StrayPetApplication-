package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.common.constant.MessageConstant;
import com.straypet.common.context.BaseContext;
import com.straypet.common.exception.BaseException;
import com.straypet.mapper.ReportMapper;
import com.straypet.pojo.dto.ReportDTO;
import com.straypet.pojo.dto.StatusDTO;
import com.straypet.pojo.entity.Report;
import com.straypet.service.NotificationService;
import com.straypet.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 流浪上报服务实现：上报 -> 接单 -> 完成 全链路
 */
@Service
@RequiredArgsConstructor
public class ReportServiceImpl implements ReportService {

    private final ReportMapper reportMapper;
    private final NotificationService notificationService;

    @Override
    public Report create(ReportDTO dto) {
        Report r = new Report();
        r.setUserId(BaseContext.getCurrentId());
        r.setSpecies(dto.getSpecies());
        r.setLocation(dto.getLocation());
        r.setDescription(dto.getDescription());
        r.setImage(dto.getImage());
        r.setStatus("待处理");
        reportMapper.insert(r);
        return r;
    }

    @Override
    public List<Report> mine() {
        return reportMapper.selectList(new LambdaQueryWrapper<Report>()
                .eq(Report::getUserId, BaseContext.getCurrentId())
                .orderByDesc(Report::getId));
    }

    @Override
    public List<Report> all(String status) {
        LambdaQueryWrapper<Report> wrapper = new LambdaQueryWrapper<Report>()
                .orderByDesc(Report::getId);
        if (status != null && !status.isBlank()) {
            wrapper.eq(Report::getStatus, status);
        }
        return reportMapper.selectList(wrapper);
    }

    @Override
    @Transactional
    public Report accept(Long id) {
        Report r = reportMapper.selectById(id);
        if (r == null) {
            throw new BaseException(404, MessageConstant.REPORT_NOT_FOUND);
        }
        // 数据库级防并发：仅"待处理"状态可被接单，其他志愿者已接走则报错
        int updated = reportMapper.update(null, new com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper<Report>()
                .eq(Report::getId, id)
                .eq(Report::getStatus, "待处理")
                .set(Report::getVolunteerId, BaseContext.getCurrentId())
                .set(Report::getStatus, "已接单"));
        if (updated == 0) {
            throw new BaseException(500, "该上报已被其他志愿者接单");
        }
        r.setVolunteerId(BaseContext.getCurrentId());
        r.setStatus("已接单");
        notificationService.send(r.getUserId(), "上报已被接单",
                "您上报的流浪动物已被志愿者接单救助，可在“我的上报”中查看进度。", "接单");
        return r;
    }

    @Override
    @Transactional
    public Report changeStatus(Long id, StatusDTO dto) {
        Report r = reportMapper.selectById(id);
        if (r == null) {
            throw new BaseException(404, MessageConstant.REPORT_NOT_FOUND);
        }
        r.setStatus(dto.getStatus());
        reportMapper.updateById(r);
        if ("已完成".equals(dto.getStatus())) {
            notificationService.send(r.getUserId(), "救助已完成",
                    "您的上报已由志愿者处理完成，感谢您的关注与帮助！", "接单");
        }
        return r;
    }
}
