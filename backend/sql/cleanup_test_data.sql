-- 清理接口验证产生的测试数据（恢复到 sql/seed.sql 状态）
USE stray_pet;

DELETE FROM t_notification WHERE id > 1;
DELETE FROM t_follow_up WHERE id > 1;
DELETE FROM t_report WHERE id > 2;
DELETE FROM t_adoption WHERE id > 2;
DELETE FROM t_animal WHERE id > 5;

SELECT (SELECT COUNT(*) FROM t_user)         AS users,
       (SELECT COUNT(*) FROM t_animal)       AS animals,
       (SELECT COUNT(*) FROM t_adoption)     AS adoptions,
       (SELECT COUNT(*) FROM t_follow_up)    AS follow_ups,
       (SELECT COUNT(*) FROM t_report)       AS reports,
       (SELECT COUNT(*) FROM t_announcement) AS announcements,
       (SELECT COUNT(*) FROM t_favorite)     AS favorites,
       (SELECT COUNT(*) FROM t_notification) AS notifications;