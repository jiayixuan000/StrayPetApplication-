package com.straypet.common.properties;

import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/**
 * 文件上传配置属性
 */
@Data
@Component
public class UploadProperties {

    /** 上传保存目录 */
    @Value("${upload.dir}")
    private String dir;
}
