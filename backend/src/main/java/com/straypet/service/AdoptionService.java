package com.straypet.service;

import com.straypet.pojo.dto.AdoptionApplyDTO;
import com.straypet.pojo.dto.AdoptionAuditDTO;
import com.straypet.pojo.dto.FollowUpDTO;
import com.straypet.pojo.entity.Adoption;
import com.straypet.pojo.entity.FollowUp;

import java.util.List;

/**
 * 领养申请服务：申请、审核、回访闭环
 */
public interface AdoptionService {

    /** 学生：提交领养申请 */
    Adoption apply(AdoptionApplyDTO dto);

    /** 学生：我的领养申请 */
    List<Adoption> mine();

    /** 志愿者/管理员：全部申请（可按状态筛选） */
    List<Adoption> all(String status);

    /** 志愿者/管理员：审核（通过 / 驳回），通过后动物置为已领养并通知申请人 */
    Adoption audit(Long id, AdoptionAuditDTO dto);

    /** 回访记录列表 */
    List<FollowUp> followUps(Long adoptionId);

    /** 志愿者/管理员：添加回访记录（round：1周/2月/3月），并提醒领养人 */
    FollowUp addFollowUp(Long adoptionId, FollowUpDTO dto);
}
