package com.straypet.service;

import com.straypet.pojo.dto.AnimalDTO;
import com.straypet.pojo.dto.AuditDTO;
import com.straypet.pojo.dto.StatusDTO;
import com.straypet.pojo.entity.Animal;

import java.util.List;

/**
 * 动物档案服务：浏览、发布、编辑、状态流转、审核
 */
public interface AnimalService {

    /** 首页列表（公开）：仅审核通过；可按种类 / 状态筛选 */
    List<Animal> list(String species, String status);

    /** 详情（公开审核通过的；志愿者/管理员可看未审核的） */
    Animal detail(Long id);

    /** 志愿者：新增待领养档案（待管理员审核） */
    Animal create(AnimalDTO dto);

    /** 志愿者：编辑档案 */
    Animal update(Long id, AnimalDTO dto);

    /** 志愿者：修改状态（救助中 -> 待领养 -> 已领养） */
    Animal changeStatus(Long id, StatusDTO dto);

    /** 志愿者：我发布的档案 */
    List<Animal> mine();

    /** 管理员：待审核档案 */
    List<Animal> pending();

    /** 管理员：审核（1 通过 / 2 下架） */
    Animal audit(Long id, AuditDTO dto);
}
