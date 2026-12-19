package com.straypet.controller.user;

import com.straypet.annotation.RequireRole;
import com.straypet.common.enumeration.RoleEnum;
import com.straypet.common.result.Result;
import com.straypet.pojo.vo.FavoriteVO;
import com.straypet.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 收藏接口
 */
@RestController
@RequestMapping("/api/favorite")
@RequiredArgsConstructor
public class FavoriteController {

    private final FavoriteService favoriteService;

    /** 我的收藏（含动物详情） */
    @GetMapping("/mine")
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<List<FavoriteVO>> mine() {
        return Result.success(favoriteService.mine());
    }

    /** 添加收藏 */
    @PostMapping
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Void> add(@RequestBody FavoriteReq body) {
        favoriteService.add(body.getAnimalId());
        return Result.success();
    }

    /** 取消收藏 */
    @DeleteMapping("/{animalId}")
    @RequireRole({RoleEnum.STUDENT, RoleEnum.VOLUNTEER, RoleEnum.ADMIN})
    public Result<Void> remove(@PathVariable Long animalId) {
        favoriteService.remove(animalId);
        return Result.success();
    }

    /** 添加收藏请求体 */
    @lombok.Data
    public static class FavoriteReq {
        private Long animalId;
    }
}
