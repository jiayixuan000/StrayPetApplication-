package com.straypet.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.straypet.pojo.entity.Announcement;
import org.apache.ibatis.annotations.Mapper;

/**
 * 平台公告 Mapper
 */
@Mapper
public interface AnnouncementMapper extends BaseMapper<Announcement> {
}
