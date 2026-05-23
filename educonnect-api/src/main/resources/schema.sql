-- ─────────────────────────────────────────────────────────────────
-- EduConnect API - Database Schema
-- ─────────────────────────────────────────────────────────────────
-- Mục đích: File này mô tả schema đầy đủ của database.
--
-- Lưu ý: JPA với `ddl-auto=update` sẽ tự động tạo/cập nhật schema.
-- File này dùng để:
--   1. Tham khảo cấu trúc bảng
--   2. Khởi tạo thủ công nếu cần
--   3. Tạo schema trên AWS RDS trước khi deploy
--
-- Để chạy thủ công trên RDS:
--   mysql -h <RDS_ENDPOINT> -u <USERNAME> -p <DB_NAME> < schema.sql
-- ─────────────────────────────────────────────────────────────────

CREATE DATABASE IF NOT EXISTS educonnect_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE educonnect_db;

-- ─────────────────────────────────────────────────────────────────
-- TABLE: users
-- Tài khoản người dùng (Student, Provider, Admin)
-- ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    email       VARCHAR(120) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,           -- BCrypt hash
    role        ENUM('STUDENT','PROVIDER','ADMIN') NOT NULL,
    enabled     BOOLEAN NOT NULL DEFAULT TRUE,
    created_at  DATETIME(6),
    updated_at  DATETIME(6),
    INDEX idx_users_email (email),
    INDEX idx_users_role (role)
);

-- ─────────────────────────────────────────────────────────────────
-- TABLE: student_profiles
-- Hồ sơ chi tiết của sinh viên (1:1 với users)
-- ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS student_profiles (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id          BIGINT NOT NULL UNIQUE,     -- 1:1 với users
    full_name        VARCHAR(120) NOT NULL,
    university       VARCHAR(150),
    major            VARCHAR(120),
    graduation_year  INT,
    gpa              DECIMAL(3,2),               -- Ví dụ: 3.65
    bio              TEXT,
    created_at       DATETIME(6),
    updated_at       DATETIME(6),
    CONSTRAINT fk_profile_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────────────────────────────
-- TABLE: student_skills
-- Kỹ năng của sinh viên (many-to-one với student_profiles)
-- ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS student_skills (
    student_profile_id  BIGINT NOT NULL,
    skill               VARCHAR(80) NOT NULL,
    CONSTRAINT fk_skill_profile FOREIGN KEY (student_profile_id) REFERENCES student_profiles(id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────────────────────────────
-- TABLE: opportunities
-- Cơ hội học tập do Provider/Admin đăng
-- ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS opportunities (
    id               BIGINT AUTO_INCREMENT PRIMARY KEY,
    provider_id      BIGINT NOT NULL,            -- FK → users (PROVIDER hoặc ADMIN)
    title            VARCHAR(200) NOT NULL,
    description      TEXT NOT NULL,
    type             ENUM('SCHOLARSHIP','COURSE','EXCHANGE_PROGRAM','RESEARCH_INTERNSHIP','COMPETITION') NOT NULL,
    provider_name    VARCHAR(160) NOT NULL,
    location         VARCHAR(160),
    online           BOOLEAN NOT NULL DEFAULT FALSE,
    major_required   VARCHAR(120),
    deadline         DATE,
    application_url  VARCHAR(500),
    status           ENUM('PUBLISHED','HIDDEN','DRAFT') NOT NULL DEFAULT 'PUBLISHED',
    created_at       DATETIME(6),
    updated_at       DATETIME(6),
    CONSTRAINT fk_opp_provider FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_opp_status (status),
    INDEX idx_opp_type (type),
    INDEX idx_opp_deadline (deadline),
    INDEX idx_opp_major (major_required),
    FULLTEXT INDEX ft_opp_search (title, description, provider_name)  -- Cho full-text search
);

-- ─────────────────────────────────────────────────────────────────
-- TABLE: opportunity_skills
-- Kỹ năng yêu cầu của cơ hội (many-to-one với opportunities)
-- ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS opportunity_skills (
    opportunity_id  BIGINT NOT NULL,
    skill           VARCHAR(80) NOT NULL,
    CONSTRAINT fk_oppskill_opp FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE CASCADE
);

-- ─────────────────────────────────────────────────────────────────
-- TABLE: bookmarks
-- Sinh viên lưu cơ hội quan tâm (many-to-many: users ↔ opportunities)
-- ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookmarks (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id      BIGINT NOT NULL,
    opportunity_id  BIGINT NOT NULL,
    created_at      DATETIME(6),
    updated_at      DATETIME(6),
    CONSTRAINT fk_bookmark_student     FOREIGN KEY (student_id)     REFERENCES users(id)         ON DELETE CASCADE,
    CONSTRAINT fk_bookmark_opportunity FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE CASCADE,
    UNIQUE KEY uk_bookmark (student_id, opportunity_id)  -- Mỗi student chỉ bookmark 1 lần
);

-- ─────────────────────────────────────────────────────────────────
-- TABLE: applications
-- Sinh viên ứng tuyển vào cơ hội học tập
-- ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS applications (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id      BIGINT NOT NULL,
    opportunity_id  BIGINT NOT NULL,
    status          ENUM('PENDING','REVIEWED','ACCEPTED','REJECTED') NOT NULL DEFAULT 'PENDING',
    created_at      DATETIME(6),
    updated_at      DATETIME(6),
    CONSTRAINT fk_app_student      FOREIGN KEY (student_id)     REFERENCES users(id)         ON DELETE CASCADE,
    CONSTRAINT fk_app_opportunity  FOREIGN KEY (opportunity_id) REFERENCES opportunities(id) ON DELETE CASCADE,
    UNIQUE KEY uk_application (student_id, opportunity_id),  -- Mỗi student chỉ apply 1 lần
    INDEX idx_app_status (status)
);
