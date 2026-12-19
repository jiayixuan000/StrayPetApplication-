package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.common.constant.MessageConstant;
import com.straypet.common.context.BaseContext;
import com.straypet.common.exception.BaseException;
import com.straypet.mapper.AnimalMapper;
import com.straypet.mapper.FavoriteMapper;
import com.straypet.pojo.entity.Animal;
import com.straypet.pojo.entity.Favorite;
import com.straypet.pojo.vo.FavoriteVO;
import com.straypet.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

/**
 * 收藏服务实现
 */
@Service
@RequiredArgsConstructor
public class FavoriteServiceImpl implements FavoriteService {

    private final FavoriteMapper favoriteMapper;
    private final AnimalMapper animalMapper;

    @Override
    public List<FavoriteVO> mine() {
        List<Favorite> list = favoriteMapper.selectList(new LambdaQueryWrapper<Favorite>()
                .eq(Favorite::getUserId, BaseContext.getCurrentId())
                .orderByDesc(Favorite::getId));
        List<FavoriteVO> result = new ArrayList<>();
        for (Favorite f : list) {
            Animal a = animalMapper.selectById(f.getAnimalId());
            if (a == null) continue;
            FavoriteVO vo = new FavoriteVO();
            vo.setFavoriteId(f.getId());
            vo.setAnimal(a);
            result.add(vo);
        }
        return result;
    }

    @Override
    public void add(Long animalId) {
        // 幂等：已收藏则直接返回
        Long count = favoriteMapper.selectCount(new LambdaQueryWrapper<Favorite>()
                .eq(Favorite::getUserId, BaseContext.getCurrentId())
                .eq(Favorite::getAnimalId, animalId));
        if (count > 0) return;
        Favorite f = new Favorite();
        f.setUserId(BaseContext.getCurrentId());
        f.setAnimalId(animalId);
        favoriteMapper.insert(f);
    }

    @Override
    public void remove(Long animalId) {
        favoriteMapper.delete(new LambdaQueryWrapper<Favorite>()
                .eq(Favorite::getUserId, BaseContext.getCurrentId())
                .eq(Favorite::getAnimalId, animalId));
    }
}
