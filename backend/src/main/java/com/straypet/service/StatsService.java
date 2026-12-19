package com.straypet.service;

import com.straypet.pojo.vo.StatsVO;

/**
 * 数据统计服务（管理员看板）
 */
public interface StatsService {

    /** 平台核心指标统计 */
    StatsVO stats();
}
