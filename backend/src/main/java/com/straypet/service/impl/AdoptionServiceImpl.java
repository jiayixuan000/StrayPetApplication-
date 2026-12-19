package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.common.constant.MessageConstant;
import com.straypet.common.context.BaseContext;
import com.straypet.common.exception.BaseException;
import com.straypet.mapper.AdoptionMapper;
import com.straypet.mapper.AnimalMapper;
import com.straypet.mapper.FollowUpMapper;
import com.straypet.pojo.dto.AdoptionApplyDTO;
import com.straypet.pojo.dto.AdoptionAuditDTO;
import com.straypet.pojo.dto.FollowUpDTO;
import com.straypet.pojo.entity.Adoption;
import com.straypet.pojo.entity.Animal;
import com.straypet.pojo.entity.FollowUp;
import com.straypet.service.AdoptionService;
import com.straypet.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 领养申请服务实现：申请 -> 审核 -> 回访 全闭环（事务保证一致性）
 */
@Service
@RequiredArgsConstructor
public class AdoptionServiceImpl implements AdoptionService {

    private final AdoptionMapper adoptionMapper;
    private final AnimalMapper animalMapper;
    private final FollowUpMapper followUpMapper;
    private final NotificationService notificationService;

    @Override
    public Adoption apply(AdoptionApplyDTO dto) {
        Animal animal = animalMapper.selectById(dto.getAnimalId());
        if (animal == null) {
            throw new BaseException(404, MessageConstant.ANIMAL_NOT_FOUND);
        }
        if (!"待领养".equals(animal.getStatus())) {
            throw new BaseException(500, MessageConstant.ANIMAL_NOT_ADOPTABLE);
        }
        Adoption ad = new Adoption();
        ad.setAnimalId(dto.getAnimalId());
        ad.setUserId(BaseContext.getCurrentId());
        ad.setDormitory(dto.getDormitory());
        ad.setExperience(dto.getExperience());
        ad.setPromise(dto.getPromise() != null ? dto.getPromise() : 1);
        ad.setStatus("待审核");
        adoptionMapper.insert(ad);
        return ad;
    }

    @Override
    public List<Adoption> mine() {
        return adoptionMapper.selectList(new LambdaQueryWrapper<Adoption>()
                .eq(Adoption::getUserId, BaseContext.getCurrentId())
                .orderByDesc(Adoption::getId));
    }

    @Override
    public List<Adoption> all(String status) {
        LambdaQueryWrapper<Adoption> wrapper = new LambdaQueryWrapper<Adoption>()
                .orderByDesc(Adoption::getId);
        if (status != null && !status.isBlank()) {
            wrapper.eq(Adoption::getStatus, status);
        }
        return adoptionMapper.selectList(wrapper);
    }

    @Override
    @Transactional
    public Adoption audit(Long id, AdoptionAuditDTO dto) {
        Adoption ad = adoptionMapper.selectById(id);
        if (ad == null) {
            throw new BaseException(404, MessageConstant.ADOPTION_NOT_FOUND);
        }
        ad.setStatus("通过".equals(dto.getAudit()) ? "通过" : "驳回");
        if ("驳回".equals(ad.getStatus())) {
            ad.setRejectReason(dto.getRejectReason());
        }
        adoptionMapper.updateById(ad);

        if ("通过".equals(ad.getStatus())) {
            // 动物置为已领养
            Animal animal = animalMapper.selectById(ad.getAnimalId());
            if (animal != null) {
                animal.setStatus("已领养");
                animalMapper.updateById(animal);
            }
            notificationService.send(ad.getUserId(), "领养申请通过",
                    "恭喜！您的领养申请已通过，请尽快与志愿者联系办理领养手续。", "申请结果");
        } else {
            notificationService.send(ad.getUserId(), "领养申请被驳回",
                    "很遗憾，您的领养申请未通过。理由：" + (ad.getRejectReason() == null ? "未填写" : ad.getRejectReason()),
                    "申请结果");
        }
        return ad;
    }

    @Override
    public List<FollowUp> followUps(Long adoptionId) {
        return followUpMapper.selectList(new LambdaQueryWrapper<FollowUp>()
                .eq(FollowUp::getAdoptionId, adoptionId)
                .orderByAsc(FollowUp::getId));
    }

    @Override
    @Transactional
    public FollowUp addFollowUp(Long adoptionId, FollowUpDTO dto) {
        FollowUp f = new FollowUp();
        f.setAdoptionId(adoptionId);
        f.setRound(dto.getRound());
        f.setContent(dto.getContent());
        f.setImage(dto.getImage());
        followUpMapper.insert(f);

        Adoption ad = adoptionMapper.selectById(adoptionId);
        if (ad != null) {
            String[] names = {"", "一周", "一个月", "三个月"};
            int r = dto.getRound() == null ? 0 : dto.getRound();
            notificationService.send(ad.getUserId(), "回访提醒",
                    "志愿者已完成" + (r < names.length ? names[r] : "") + "回访打卡，请留意。", "回访");
        }
        return f;
    }
}
