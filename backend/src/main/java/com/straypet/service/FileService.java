package com.straypet.service;

import org.springframework.web.multipart.MultipartFile;

/**
 * 文件上传服务
 */
public interface FileService {

    /**
     * 图片上传，返回可访问相对路径（/api/files/yyyyMMdd/xxx.jpg）
     */
    String upload(MultipartFile file);
}
