package com.straypet.controller.user;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.dto.AdoptionApplyDTO;
import com.straypet.pojo.dto.AdoptionAuditDTO;
import com.straypet.pojo.dto.FollowUpDTO;
import com.straypet.pojo.entity.Adoption;
import com.straypet.pojo.entity.FollowUp;
import com.straypet.service.AdoptionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 用户端领养接口：学生申请 + 志愿者审核回访
 */
@RestController
@RequestMapping("/api/adoption")
@RequiredArgsConstructor
public class AdoptionController {

    private final AdoptionService adoptionService;

    /** 学生：提交领养申请 */
    @PostMapping
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER})
    public Result<Adoption> apply(@RequestBody @Valid AdoptionApplyDTO dto) {
        return Result.success(adoptionService.apply(dto));
    }

    /** 学生：我的领养申请 */
    @GetMapping("/mine")
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER})
    public Result<List<Adoption>> mine() {
        return Result.success(adoptionService.mine());
    }

    /** 志愿者/管理员：全部申请（可按状态筛选） */
    @GetMapping
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<List<Adoption>> all(@RequestParam(required = false) String status) {
        return Result.success(adoptionService.all(status));
    }

    /** 志愿者/管理员：审核（通过 / 驳回） */
    @PutMapping("/{id}/audit")
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Adoption> audit(@PathVariable Long id, @RequestBody @Valid AdoptionAuditDTO dto) {
        return Result.success(adoptionService.audit(id, dto));
    }

    /** 回访记录列表 */
    @GetMapping("/{id}/followUps")
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<List<FollowUp>> followUps(@PathVariable Long id) {
        return Result.success(adoptionService.followUps(id));
    }

    /** 志愿者/管理员：添加回访记录（round：1周/2月/3月） */
    @PostMapping("/{id}/followUp")
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<FollowUp> addFollowUp(@PathVariable Long id, @RequestBody @Valid FollowUpDTO dto) {
        return Result.success(adoptionService.addFollowUp(id, dto));
    }
}
