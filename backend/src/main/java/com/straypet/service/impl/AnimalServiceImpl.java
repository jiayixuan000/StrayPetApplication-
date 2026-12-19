package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.common.constant.MessageConstant;
import com.straypet.common.context.BaseContext;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.exception.BaseException;
import com.straypet.mapper.UserMapper;
import com.straypet.pojo.entity.Animal;
import com.straypet.pojo.entity.User;
import com.straypet.mapper.AnimalMapper;
import com.straypet.pojo.dto.AnimalDTO;
import com.straypet.pojo.dto.AuditDTO;
import com.straypet.pojo.dto.StatusDTO;
import com.straypet.service.AnimalService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 动物档案服务实现
 */
@Service
@RequiredArgsConstructor
public class AnimalServiceImpl implements AnimalService {

    private final AnimalMapper animalMapper;
    private final UserMapper userMapper;

    @Override
    public List<Animal> list(String species, String status) {
        LambdaQueryWrapper<Animal> wrapper = new LambdaQueryWrapper<Animal>()
                .eq(Animal::getAuditStatus, 1)
                .orderByDesc(Animal::getId);
        if (species != null && !species.isBlank()) {
            wrapper.eq(Animal::getSpecies, species);
        }
        if (status != null && !status.isBlank()) {
            wrapper.eq(Animal::getStatus, status);
        }
        return animalMapper.selectList(wrapper);
    }

    @Override
    public Animal detail(Long id) {
        Animal a = animalMapper.selectById(id);
        if (a == null) {
            throw new BaseException(404, MessageConstant.ANIMAL_NOT_FOUND);
        }
        // 未过审档案：仅志愿者 / 管理员可见
        if (a.getAuditStatus() == null || a.getAuditStatus() != 1) {
            Long userId = BaseContext.getCurrentId();
            if (userId == null) {
                throw new BaseException(403, MessageConstant.ANIMAL_NOT_AUDITED);
            }
            User u = userMapper.selectById(userId);
            boolean allow = u != null && (RoleEnum.VOLUNTEER.getCode().equals(u.getRole())
                    || RoleEnum.ADMIN.getCode().equals(u.getRole()));
            if (!allow) {
                throw new BaseException(403, MessageConstant.ANIMAL_NOT_AUDITED);
            }
        }
        return a;
    }

    @Override
    public Animal create(AnimalDTO dto) {
        Animal a = new Animal();
        copyProperties(dto, a);
        a.setStatus(dto.getStatus() != null ? dto.getStatus() : "待领养");
        a.setPublisherId(BaseContext.getCurrentId());
        a.setAuditStatus(0); // 待管理员审核
        animalMapper.insert(a);
        return a;
    }

    @Override
    public Animal update(Long id, AnimalDTO dto) {
        Animal a = animalMapper.selectById(id);
        if (a == null) {
            throw new BaseException(404, MessageConstant.ANIMAL_NOT_FOUND);
        }
        copyProperties(dto, a);
        if (dto.getPhotos() != null) a.setPhotos(dto.getPhotos());
        animalMapper.updateById(a);
        return a;
    }

    @Override
    public Animal changeStatus(Long id, StatusDTO dto) {
        Animal a = animalMapper.selectById(id);
        if (a == null) {
            throw new BaseException(404, MessageConstant.ANIMAL_NOT_FOUND);
        }
        a.setStatus(dto.getStatus());
        animalMapper.updateById(a);
        return a;
    }

    @Override
    public List<Animal> mine() {
        return animalMapper.selectList(new LambdaQueryWrapper<Animal>()
                .eq(Animal::getPublisherId, BaseContext.getCurrentId())
                .orderByDesc(Animal::getId));
    }

    @Override
    public List<Animal> pending() {
        return animalMapper.selectList(new LambdaQueryWrapper<Animal>()
                .eq(Animal::getAuditStatus, 0)
                .orderByDesc(Animal::getId));
    }

    @Override
    public Animal audit(Long id, AuditDTO dto) {
        Animal a = animalMapper.selectById(id);
        if (a == null) {
            throw new BaseException(404, MessageConstant.ANIMAL_NOT_FOUND);
        }
        a.setAuditStatus(dto.getAudit());
        animalMapper.updateById(a);
        return a;
    }

    private void copyProperties(AnimalDTO dto, Animal a) {
        a.setName(dto.getName());
        a.setSpecies(dto.getSpecies());
        a.setAge(dto.getAge());
        a.setGender(dto.getGender());
        a.setFurColor(dto.getFurColor());
        a.setPersonality(dto.getPersonality());
        a.setRescueLocation(dto.getRescueLocation());
        a.setVaccine(dto.getVaccine());
        a.setDeworming(dto.getDeworming());
        a.setNeutered(dto.getNeutered());
        a.setDescription(dto.getDescription());
        a.setPhotos(dto.getPhotos());
    }
}
