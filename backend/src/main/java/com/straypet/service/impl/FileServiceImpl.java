package com.straypet.service.impl;

import com.straypet.common.constant.MessageConstant;
import com.straypet.common.exception.BaseException;
import com.straypet.common.properties.UploadProperties;
import com.straypet.service.FileService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

/**
 * 文件上传服务实现：按日期分目录存储，返回 /api/files/** 相对路径
 */
@Service
@RequiredArgsConstructor
public class FileServiceImpl implements FileService {

    private final UploadProperties uploadProperties;

    @Override
    public String upload(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new BaseException(500, "文件为空");
        }
        String original = file.getOriginalFilename();
        String ext = original != null && original.contains(".")
                ? original.substring(original.lastIndexOf('.')) : ".jpg";
        String dateDir = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        // 配置中的相对目录统一解析为绝对路径，避免 jar 运行时被 Tomcat 解析到临时目录
        File base = Paths.get(uploadProperties.getDir()).toAbsolutePath().normalize().toFile();
        File dir = new File(base, dateDir);
        if (!dir.exists() && !dir.mkdirs()) {
            throw new BaseException(500, MessageConstant.UPLOAD_FAILED);
        }
        String filename = UUID.randomUUID().toString().replace("-", "").substring(0, 16) + ext;
        try {
            file.transferTo(new File(dir, filename));
        } catch (Exception e) {
            throw new BaseException(500, MessageConstant.UPLOAD_FAILED + "：" + e.getMessage());
        }
        return "/api/files/" + dateDir + "/" + filename;
    }
}
