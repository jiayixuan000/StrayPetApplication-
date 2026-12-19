package com.straypet.service;

import com.straypet.pojo.dto.ReportDTO;
import com.straypet.pojo.dto.StatusDTO;
import com.straypet.pojo.entity.Report;

import java.util.List;

/**
 * 流浪上报服务：上报、接单、救助闭环
 */
public interface ReportService {

    /** 学生：提交流浪动物上报 */
    Report create(ReportDTO dto);

    /** 学生：我的上报记录 */
    List<Report> mine();

    /** 志愿者：全部上报（可按状态筛选） */
    List<Report> all(String status);

    /** 志愿者：接单救助（接单后通知上报人） */
    Report accept(Long id);

    /** 志愿者：修改上报状态（已完成等） */
    Report changeStatus(Long id, StatusDTO dto);
}
