package com.straypet.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.straypet.pojo.entity.Report;
import org.apache.ibatis.annotations.Mapper;

/**
 * 流浪上报 Mapper
 */
@Mapper
public interface ReportMapper extends BaseMapper<Report> {
}
