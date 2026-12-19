-- 种子数据
USE stray_pet;

-- 用户 (密码统一 123456, MD5)
INSERT INTO t_user (id, username, password, nickname, phone, email, role, status) VALUES
(1, 'admin',   MD5('123456'), '平台管理员', '13800000000', 'admin@school.edu.cn', 2, 0),
(2, 'volunteer', MD5('123456'), '志愿者小刘', '13900000000', 'volunteer@school.edu.cn', 1, 0),
(3, 'student', MD5('123456'), '爱猫的晓明', '13700000000', 'student@school.edu.cn', 0, 0);

-- 动物档案 (发布者为志愿者2, 审核通过)
INSERT INTO t_animal (id, name, species, age, gender, fur_color, personality, rescue_location, vaccine, deworming, neutered, description, status, photos, publisher_id, audit_status) VALUES
(1, '橘子', '猫', '约2岁', '公', '橘色', '亲人黏人，喜欢蹭人', '图书馆后山灌木丛', 1, 1, 1, '性情温顺的橘猫，已被志愿者带到校门口宠物医院体检，身体健康，适合有养猫经验的同学领养。', '待领养', '/api/files/demo/cat1.jpg,/api/files/demo/cat2.jpg', 2, 1),
(2, '小白', '猫', '约1岁', '母', '白色', '胆小但温柔', '宿舍区3号楼旁', 1, 1, 0, '白色小猫，之前受伤被救助，目前已痊愈，性格有些胆小，希望领养人能多陪伴适应。', '待领养', '/api/files/demo/cat3.jpg', 2, 1),
(3, '大橘', '狗', '约3岁', '公', '黄白相间', '活泼亲人，喜欢跑动', '操场看台角落', 1, 1, 1, '亲人的土狗，曾经在操场流浪多日，被志愿者救助安置，已接种疫苗，非常适合有院子或愿意每天遛狗的同学。', '待领养', '/api/files/demo/dog1.jpg', 2, 1),
(4, '豆豆', '狗', '约6个月', '母', '棕色', '活泼好动，对陌生人友好', '东门快递点', 1, 1, 0, '幼犬，还需接种后续疫苗，性格活泼，正在学校救助点安置，等待一个负责任的领养人。', '救助中', '/api/files/demo/dog2.jpg', 2, 1),
(5, '雪球', '猫', '约1岁半', '母', '灰白', '优雅安静，喜欢晒太阳', '人工湖旁长椅', 1, 1, 1, '一只安静的灰白猫，常在人工湖边晒太阳，已绝育并定期驱虫，适合安静的单人宿舍。', '已领养', '/api/files/demo/cat3.jpg', 2, 1);

-- 公告
INSERT INTO t_announcement (id, title, content, type) VALUES
(1, '校园流浪猫狗领养须知', '请同学们认真阅读：领养前请评估居住环境与时间精力，宿舍领养需征得舍友同意；承诺绝不以任何理由弃养，如有特殊情况请及时联系志愿者协商转介。', '领养须知'),
(2, '冬季流浪动物救助通知', '寒潮来临，如在校内发现受伤或冻饿的流浪猫狗，请通过"救助上报"功能及时上报，志愿者会尽快接单前往救助。', '救助通知'),
(3, 'TNR绝育行动招募志愿者', '本周末将在校医院开展流浪猫TNR绝育行动，欢迎有经验的同学报名参加。', '救助通知');

-- 领养申请 (学生1提交, 对应动物1, 待审核)
INSERT INTO t_adoption (id, animal_id, user_id, dormitory, experience, promise, status) VALUES
(1, 1, 3, '研究生宿舍3号楼，单人间，已征得舍友同意', '家中有养猫经验，曾在老家养过两年橘猫', 1, '待审核');

-- 流浪上报 (学生3上报)
INSERT INTO t_report (id, user_id, species, location, description, status) VALUES
(1, 3, '猫', '图书馆东侧花坛', '一只受伤的小猫蜷缩在花坛里，左腿好像受伤了', '待处理'),
(2, 3, '狗', '操场看台', '一只黄白色土狗经常出现在操场，很亲人，疑似无主', '待处理');

-- 回访记录 (动物5 已领养, 申请通过后回访)
INSERT INTO t_adoption (id, animal_id, user_id, dormitory, experience, promise, status) VALUES
(2, 5, 3, '研究生宿舍3号楼', '有养猫经验', 1, '通过');

INSERT INTO t_follow_up (id, adoption_id, round, content) VALUES
(1, 2, 1, '一周回访：雪球适应良好，胃口正常，已定期驱虫。');

-- 科普
INSERT INTO t_knowledge (id, title, category, content, video_url) VALUES
(1, '什么是TNR绝育', 'TNR', 'TNR是抓捕、绝育、放归的简称，是科学控制流浪猫种群数量的有效方式。通过绝育，可以避免无序繁殖，减少流浪猫数量，降低疾病传播风险。', '/api/files/demo/video1.mp4'),
(2, '猫狗科学喂养常识', '喂养', '流浪猫狗喂养要注意食物卫生，避免喂食含盐过高的食物；定点定时喂养，避免投喂剩饭剩菜；提供清洁饮水。', NULL),
(3, '弃养的危害', '弃养', '弃养会加剧流浪动物生存困难，增加患病风险，也易引发校园安全事故。领养前请慎重考虑，一旦领养请负责到底。', NULL),
(4, '校园养宠公约', '公约', '遵守学校宿舍管理规定，不养禁养宠物；饲养时注意卫生，不干扰他人；科学饲养，安全遛狗栓绳；发现流浪动物及时上报。', NULL);

-- 收藏 (学生3收藏动物1和3)
INSERT INTO t_favorite (user_id, animal_id) VALUES (3, 1), (3, 3);

-- 通知 (学生3: 上报被接单)
INSERT INTO t_notification (user_id, title, content, type) VALUES
(3, '上报已接单', '您上报的流浪猫已被志愿者接单救助，可在"我的上报"中查看进度。', '接单');