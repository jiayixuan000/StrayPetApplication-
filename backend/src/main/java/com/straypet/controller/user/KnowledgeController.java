package com.straypet.controller.user;

import com.straypet.common.result.Result;
import com.straypet.pojo.entity.Knowledge;
import com.straypet.service.KnowledgeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 养宠科普接口（公开浏览）
 */
@RestController
@RequestMapping("/api/knowledge")
@RequiredArgsConstructor
public class KnowledgeController {

    private final KnowledgeService knowledgeService;

    /** 科普列表（公开） */
    @GetMapping
    public Result<List<Knowledge>> list() {
        return Result.success(knowledgeService.list());
    }

    /** 科普详情（公开） */
    @GetMapping("/{id}")
    public Result<Knowledge> detail(@PathVariable Long id) {
        return Result.success(knowledgeService.detail(id));
    }
}
