package com.straypet.pojo.vo;

import com.straypet.pojo.entity.Animal;
import lombok.Data;

/**
 * 收藏条目视图对象（收藏 id + 动物档案）
 */
@Data
public class FavoriteVO {

    private Long favoriteId;

    private Animal animal;
}
