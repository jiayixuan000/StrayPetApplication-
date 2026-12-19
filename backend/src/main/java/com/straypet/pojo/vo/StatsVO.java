package com.straypet.pojo.vo;

import lombok.Data;

/**
 * 数据统计看板视图对象
 */
@Data
public class StatsVO {

    /** 本月上报数量 */
    private Long monthReport;

    /** 已成功领养数量 */
    private Long adopted;

    /** 当前待领养数量 */
    private Long adoptable;

    /** 动物档案总量 */
    private Long totalAnimal;

    /** 注册用户总量 */
    private Long totalUser;

    /** 志愿者数量 */
    private Long totalVolunteer;

    /** 待审核动物数 */
    private Long pendingAnimal;

    /** 待审核领养申请数 */
    private Long pendingAdoption;

    /** 待处理上报数 */
    private Long pendingReport;
}
