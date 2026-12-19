package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.common.constant.MessageConstant;
import com.straypet.common.exception.BaseException;
import com.straypet.mapper.AnnouncementMapper;
import com.straypet.pojo.dto.AnnouncementDTO;
import com.straypet.pojo.entity.Announcement;
import com.straypet.service.AnnouncementService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 平台公告服务实现
 */
@Service
@RequiredArgsConstructor
public class AnnouncementServiceImpl implements AnnouncementService {

    private final AnnouncementMapper announcementMapper;

    @Override
    public List<Announcement> list() {
        return announcementMapper.selectList(
                new LambdaQueryWrapper<Announcement>().orderByDesc(Announcement::getId));
    }

    @Override
    public Announcement create(AnnouncementDTO dto) {
        Announcement a = new Announcement();
        a.setTitle(dto.getTitle());
        a.setContent(dto.getContent());
        a.setImage(dto.getImage());
        a.setType(dto.getType() != null ? dto.getType() : "领养须知");
        announcementMapper.insert(a);
        return a;
    }

    @Override
    public Announcement update(Long id, AnnouncementDTO dto) {
        Announcement a = announcementMapper.selectById(id);
        if (a == null) {
            throw new BaseException(404, MessageConstant.NOT_FOUND);
        }
        a.setTitle(dto.getTitle());
        a.setContent(dto.getContent());
        a.setImage(dto.getImage());
        a.setType(dto.getType());
        announcementMapper.updateById(a);
        return a;
    }

    @Override
    public void delete(Long id) {
        announcementMapper.deleteById(id);
    }
}
