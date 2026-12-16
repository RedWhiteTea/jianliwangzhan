-- 留言系统使用的表，全部以 gb_ 开头，不会动到同库里已有的 schedules 表。
-- 角色：管理员（admin）可以登录后台并管理留言；游客（guest）无需登录，可浏览公开留言、提交留言。

CREATE TABLE IF NOT EXISTS gb_roles (
  code VARCHAR(20) NOT NULL,
  name VARCHAR(30) NOT NULL,
  description VARCHAR(180) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS gb_users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL,
  password_hash VARCHAR(100) NOT NULL,
  role_code VARCHAR(20) NOT NULL DEFAULT 'guest',
  display_name VARCHAR(60) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_gb_users_username (username),
  KEY idx_gb_users_role (role_code),
  CONSTRAINT fk_gb_users_role FOREIGN KEY (role_code) REFERENCES gb_roles (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS gb_messages (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  author_name VARCHAR(40) NOT NULL,
  author_email VARCHAR(120) NULL,
  content VARCHAR(1000) NOT NULL,
  role_code VARCHAR(20) NOT NULL DEFAULT 'guest',
  status ENUM('pending', 'approved', 'hidden') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_gb_messages_status_created (status, created_at),
  KEY idx_gb_messages_created (created_at),
  KEY idx_gb_messages_role (role_code),
  CONSTRAINT fk_gb_messages_role FOREIGN KEY (role_code) REFERENCES gb_roles (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
