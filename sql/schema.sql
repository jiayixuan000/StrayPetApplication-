-- 校园流浪动物救助平台 数据库脚本
-- 数据库: stray_pet  (MySQL 5.7, utf8mb4)

CREATE DATABASE IF NOT EXISTS stray_pet DEFAULT CHARSET utf8mb4 COLLATE utf8mb4_general_ci;
USE stray_pet;

-- 用户表 (0学生 1志愿者 2管理员)
DROP TABLE IF EXISTS t_user;
CREATE TABLE t_user (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  username    VARCHAR(50)  NOT NULL UNIQUE COMMENT '登录名',
  password    VARCHAR(100) NOT NULL COMMENT '密码',
  nickname    VARCHAR(50)  DEFAULT NULL COMMENT '昵称',
  phone       VARCHAR(20)  DEFAULT NULL,
  email       VARCHAR(50)  DEFAULT NULL,
  avatar      VARCHAR(255) DEFAULT NULL COMMENT '头像图片路径',
  role        TINYINT      NOT NULL DEFAULT 0 COMMENT '0学生 1志愿者 2管理员',
  status      TINYINT      NOT NULL DEFAULT 0 COMMENT '0正常 1封禁',
  created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB COMMENT='用户表';

-- 动物档案
DROP TABLE IF EXISTS t_animal;
CREATE TABLE t_animal (
  id             BIGINT AUTO_INCREMENT PRIMARY KEY,
  name           VARCHAR(50)  NOT NULL,
  species        VARCHAR(10)  NOT NULL COMMENT '猫 / 狗',
  age            VARCHAR(20)  DEFAULT NULL,
  gender         VARCHAR(10)  DEFAULT NULL COMMENT '公 / 母',
  fur_color      VARCHAR(50)  DEFAULT NULL COMMENT '毛色',
  personality    VARCHAR(200) DEFAULT NULL COMMENT '性格',
  rescue_location VARCHAR(200) DEFAULT NULL COMMENT '救助地点',
  vaccine        TINYINT      DEFAULT 0 COMMENT '是否已打疫苗',
  deworming      TINYINT      DEFAULT 0 COMMENT '是否已驱虫',
  neutered       TINYINT      DEFAULT 0 COMMENT '是否已绝育',
  description    TEXT,
  status         VARCHAR(20)  DEFAULT '待领养' COMMENT '待领养 / 救助中 / 已领养',
  photos         TEXT COMMENT '逗号分隔的图片路径',
  publisher_id   BIGINT       DEFAULT NULL COMMENT '发布志愿者id',
  audit_status   TINYINT      DEFAULT 0 COMMENT '0待审核 1通过 2下架',
  created_at     DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB COMMENT='动物档案';

-- 公告
DROP TABLE IF EXISTS t_announcement;
CREATE TABLE t_announcement (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(100) NOT NULL,
  content    TEXT,
  image      VARCHAR(255) DEFAULT NULL,
  type       VARCHAR(50)  DEFAULT '领养须知' COMMENT '领养须知 / 救助通知',
  created_at DATETIME     DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME     DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB COMMENT='首页轮播公告';

-- 领养申请
DROP TABLE IF EXISTS t_adoption;
CREATE TABLE t_adoption (
  id            BIGINT AUTO_INCREMENT PRIMARY KEY,
  animal_id     BIGINT,
  user_id       BIGINT,
  dormitory     VARCHAR(200) DEFAULT NULL COMMENT '宿舍/居住情况',
  experience    VARCHAR(500) DEFAULT NULL COMMENT '养宠经验',
  promise       TINYINT      DEFAULT 1 COMMENT '承诺不弃养',
  status        VARCHAR(20)  DEFAULT '待审核' COMMENT '待审核 / 通过 / 驳回',
  reject_reason VARCHAR(200) DEFAULT NULL COMMENT '驳回理由',
  created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB COMMENT='领养申请';

-- 流浪动物上报
DROP TABLE IF EXISTS t_report;
CREATE TABLE t_report (
  id            BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id       BIGINT,
  species       VARCHAR(20)  DEFAULT NULL COMMENT '猫 / 狗',
  location      VARCHAR(200) DEFAULT NULL COMMENT '位置',
  description   VARCHAR(500) DEFAULT NULL,
  image         VARCHAR(255) DEFAULT NULL COMMENT '照片路径',
  status        VARCHAR(20)  DEFAULT '待处理' COMMENT '待处理 / 已接单 / 已完成',
  volunteer_id  BIGINT       DEFAULT NULL COMMENT '接单志愿者id',
  created_at    DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB COMMENT='流浪动物上报';

-- 收藏
DROP TABLE IF EXISTS t_favorite;
CREATE TABLE t_favorite (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT NOT NULL,
  animal_id  BIGINT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uk_user_animal (user_id, animal_id)
) ENGINE=InnoDB COMMENT='收藏';

-- 回访记录
DROP TABLE IF EXISTS t_follow_up;
CREATE TABLE t_follow_up (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  adoption_id BIGINT COMMENT '对应领养申请',
  round       TINYINT COMMENT '1一周 2一月 3三月',
  content     VARCHAR(500) DEFAULT NULL,
  image       VARCHAR(255) DEFAULT NULL,
  created_at  DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB COMMENT='回访记录';

-- 科普文章
DROP TABLE IF EXISTS t_knowledge;
CREATE TABLE t_knowledge (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(100) DEFAULT NULL,
  category   VARCHAR(50)  DEFAULT NULL COMMENT 'TNR / 喂养 / 弃养 / 公约',
  content    TEXT,
  video_url  VARCHAR(255) DEFAULT NULL COMMENT '科普视频地址',
  created_at DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB COMMENT='养宠科普';

-- 消息通知
DROP TABLE IF EXISTS t_notification;
CREATE TABLE t_notification (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT,
  title      VARCHAR(100) DEFAULT NULL,
  content    VARCHAR(500) DEFAULT NULL,
  type       VARCHAR(50)  DEFAULT NULL COMMENT '申请结果 / 接单 / 回访',
  is_read    TINYINT      DEFAULT 0,
  created_at DATETIME     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB COMMENT='消息通知';