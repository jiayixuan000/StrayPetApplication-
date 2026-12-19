package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.common.constant.MessageConstant;
import com.straypet.common.exception.BaseException;
import com.straypet.mapper.KnowledgeMapper;
import com.straypet.pojo.entity.Knowledge;
import com.straypet.service.KnowledgeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 养宠科普服务实现（公开浏览）
 */
@Service
@RequiredArgsConstructor
public class KnowledgeServiceImpl implements KnowledgeService {

    private final KnowledgeMapper knowledgeMapper;

    @Override
    public List<Knowledge> list() {
        return knowledgeMapper.selectList(
                new LambdaQueryWrapper<Knowledge>().orderByAsc(Knowledge::getId));
    }

    @Override
    public Knowledge detail(Long id) {
        Knowledge k = knowledgeMapper.selectById(id);
        if (k == null) {
            throw new BaseException(404, MessageConstant.KNOWLEDGE_NOT_FOUND);
        }
        return k;
    }
}
