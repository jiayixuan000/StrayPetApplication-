package com.straypet.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.straypet.pojo.entity.Animal;
import org.apache.ibatis.annotations.Mapper;

/**
 * 动物档案 Mapper
 */
@Mapper
public interface AnimalMapper extends BaseMapper<Animal> {

}
