package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.mapper.AdoptionMapper;
import com.straypet.mapper.AnimalMapper;
import com.straypet.mapper.ReportMapper;
import com.straypet.mapper.UserMapper;
import com.straypet.pojo.entity.Adoption;
import com.straypet.pojo.entity.Animal;
import com.straypet.pojo.entity.Report;
import com.straypet.pojo.entity.User;
import com.straypet.pojo.vo.StatsVO;
import com.straypet.service.StatsService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 数据统计服务实现：全部指标走 SQL 聚合查询，不再全表拉回内存过滤
 */
@Service
@RequiredArgsConstructor
public class StatsServiceImpl implements StatsService {

    private final ReportMapper reportMapper;
    private final AnimalMapper animalMapper;
    private final UserMapper userMapper;
    private final AdoptionMapper adoptionMapper;

    @Override
    public StatsVO stats() {
        LocalDateTime monthStart = LocalDate.now().withDayOfMonth(1).atStartOfDay();

        StatsVO vo = new StatsVO();
        // 本月上报数量
        vo.setMonthReport(reportMapper.selectCount(new LambdaQueryWrapper<Report>()
                .ge(Report::getCreatedAt, monthStart)));
        // 已成功领养 / 待领养
        vo.setAdopted(animalMapper.selectCount(new LambdaQueryWrapper<Animal>()
                .eq(Animal::getStatus, "已领养")));
        vo.setAdoptable(animalMapper.selectCount(new LambdaQueryWrapper<Animal>()
                .eq(Animal::getStatus, "待领养")
                .eq(Animal::getAuditStatus, 1)));
        // 档案总量
        vo.setTotalAnimal(animalMapper.selectCount(null));
        // 用户总量 / 志愿者数
        vo.setTotalUser(userMapper.selectCount(null));
        vo.setTotalVolunteer(userMapper.selectCount(new LambdaQueryWrapper<User>()
                .eq(User::getRole, 1)));
        // 各类待办
        vo.setPendingAnimal(animalMapper.selectCount(new LambdaQueryWrapper<Animal>()
                .eq(Animal::getAuditStatus, 0)));
        vo.setPendingAdoption(adoptionMapper.selectCount(new LambdaQueryWrapper<Adoption>()
                .eq(Adoption::getStatus, "待审核")));
        vo.setPendingReport(reportMapper.selectCount(new LambdaQueryWrapper<Report>()
                .eq(Report::getStatus, "待处理")));
        return vo;
    }
}
