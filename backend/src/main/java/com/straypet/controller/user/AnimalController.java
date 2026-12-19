package com.straypet.controller.user;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.entity.Animal;
import com.straypet.pojo.dto.AnimalDTO;
import com.straypet.pojo.dto.StatusDTO;
import com.straypet.service.AnimalService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 用户端动物档案接口：
 * 公开浏览（首页列表 / 详情）+ 志愿者发布维护
 */
@RestController
@RequestMapping("/api/animal")
@RequiredArgsConstructor
public class AnimalController {

    private final AnimalService animalService;

    /** 首页列表（公开）：仅审核通过的；可按种类 / 状态筛选 */
    @GetMapping
    public Result<List<Animal>> list(@RequestParam(required = false) String species,
            @RequestParam(required = false) String status) {
        return Result.success(animalService.list(species, status));
    }

    /** 详情（公开审核通过的；志愿者/管理员可看未审核的） */
    @GetMapping("/{id}")
    public Result<Animal> detail(@PathVariable Long id) {
        return Result.success(animalService.detail(id));
    }

    /** 志愿者：新增待领养档案（待管理员审核） */
    @PostMapping
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Animal> create(@RequestBody @Valid AnimalDTO dto) {
        return Result.success(animalService.create(dto));
    }

    /** 志愿者：编辑档案 */
    @PutMapping("/{id}")
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Animal> update(@PathVariable Long id, @RequestBody @Valid AnimalDTO dto) {
        return Result.success(animalService.update(id, dto));
    }

    /** 志愿者：修改状态（救助中 -> 待领养 -> 已领养） */
    @PutMapping("/{id}/status")
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Animal> changeStatus(@PathVariable Long id, @RequestBody @Valid StatusDTO dto) {
        return Result.success(animalService.changeStatus(id, dto));
    }

    /** 志愿者：我发布的档案 */
    @GetMapping("/mine")
    @RequireRole({RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<List<Animal>> mine() {
        return Result.success(animalService.mine());
    }
}
