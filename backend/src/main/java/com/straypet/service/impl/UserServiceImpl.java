package com.straypet.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.straypet.common.constant.MessageConstant;
import com.straypet.common.context.BaseContext;
import com.straypet.common.exception.BaseException;
import com.straypet.mapper.UserMapper;
import com.straypet.pojo.dto.ProfileDTO;
import com.straypet.pojo.dto.RoleDTO;
import com.straypet.pojo.dto.UserStatusDTO;
import com.straypet.pojo.entity.User;
import com.straypet.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 用户服务实现
 */
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserMapper userMapper;

    @Override
    public User me() {
        User u = userMapper.selectById(BaseContext.getCurrentId());
        if (u == null) {
            throw new BaseException(404, MessageConstant.USER_NOT_FOUND);
        }
        u.setPassword(null);
        return u;
    }

    @Override
    public User updateProfile(ProfileDTO dto) {
        User u = userMapper.selectById(BaseContext.getCurrentId());
        if (u == null) {
            throw new BaseException(404, MessageConstant.USER_NOT_FOUND);
        }
        if (dto.getNickname() != null) u.setNickname(dto.getNickname());
        if (dto.getPhone() != null) u.setPhone(dto.getPhone());
        if (dto.getEmail() != null) u.setEmail(dto.getEmail());
        if (dto.getAvatar() != null) u.setAvatar(dto.getAvatar());
        userMapper.updateById(u);
        u.setPassword(null);
        return u;
    }

    @Override
    public List<User> list() {
        List<User> list = userMapper.selectList(
                new LambdaQueryWrapper<User>().orderByAsc(User::getId));
        list.forEach(u -> u.setPassword(null));
        return list;
    }

    @Override
    public User setRole(Long id, RoleDTO dto) {
        User u = userMapper.selectById(id);
        if (u == null) {
            throw new BaseException(404, MessageConstant.USER_NOT_FOUND);
        }
        u.setRole(dto.getRole());
        userMapper.updateById(u);
        u.setPassword(null);
        return u;
    }

    @Override
    public User setStatus(Long id, UserStatusDTO dto) {
        User u = userMapper.selectById(id);
        if (u == null) {
            throw new BaseException(404, MessageConstant.USER_NOT_FOUND);
        }
        u.setStatus(dto.getStatus());
        userMapper.updateById(u);
        u.setPassword(null);
        return u;
    }
}
