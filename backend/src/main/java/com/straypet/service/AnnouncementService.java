package com.straypet.service;

import com.straypet.pojo.dto.AnnouncementDTO;
import com.straypet.pojo.entity.Announcement;

import java.util.List;

/**
 * 平台公告服务：公开浏览 + 管理员维护
 */
public interface AnnouncementService {

    /** 公告列表（公开，首页轮播） */
    List<Announcement> list();

    /** 管理员：新增 */
    Announcement create(AnnouncementDTO dto);

    /** 管理员：编辑 */
    Announcement update(Long id, AnnouncementDTO dto);

    /** 管理员：删除 */
    void delete(Long id);
}
