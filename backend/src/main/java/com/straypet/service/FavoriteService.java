package com.straypet.service;

import com.straypet.pojo.vo.FavoriteVO;

import java.util.List;

/**
 * 收藏服务
 */
public interface FavoriteService {

    /** 我的收藏（含动物详情） */
    List<FavoriteVO> mine();

    /** 添加收藏（重复添加幂等） */
    void add(Long animalId);

    /** 取消收藏 */
    void remove(Long animalId);
}
