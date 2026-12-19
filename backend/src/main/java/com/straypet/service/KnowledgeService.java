package com.straypet.service;

import com.straypet.pojo.entity.Knowledge;

import java.util.List;

/**
 * 养宠科普服务（公开浏览）
 */
public interface KnowledgeService {

    /** 科普列表 */
    List<Knowledge> list();

    /** 科普详情 */
    Knowledge detail(Long id);
}
