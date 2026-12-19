package com.straypet.controller.admin;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.dto.AuditDTO;
import com.straypet.pojo.entity.Animal;
import com.straypet.service.AnimalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 管理端动物审核接口
 */
@RequestMapping("/api/animal")
@RestController
@RequiredArgsConstructor//会为所有 final 字段自动生成构造器：
// AdoptionServiceImpl(AdoptionMapper, AnimalMapper, ...)，
// Spring 看到构造器就把依赖传进来——注入这件事照样做了，只是换了通道。
public class AdminAnimalController {

//    @Autowired
    // @RequiredArgsConstructor + final 字段。这种写法叫构造器注入，两种写法效果完全一样，
    //Autowired 后面的接口可以被改，可以被改为空，
    private final AnimalService animalService;

    /** 管理员：待审核档案 */
    @GetMapping("/pending")
    @RequireRole({RoleEnum.ADMIN})
    public Result<List<Animal>> pending() {
        return Result.success(animalService.pending());
    }

    /** 管理员：审核（1 通过 / 2 下架） */
    @PutMapping("/{id}/audit")
    @RequireRole({RoleEnum.ADMIN})
    public Result<Animal> audit(@PathVariable Long id, @RequestBody @Valid AuditDTO dto) {
        return Result.success(animalService.audit(id, dto));
    }
}
