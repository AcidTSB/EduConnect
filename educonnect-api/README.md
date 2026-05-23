# EduConnect API

> RESTful API giúp sinh viên quản lý hồ sơ học tập, tìm kiếm cơ hội sau đại học và đăng ký các cơ hội như học bổng, khóa học, chương trình trao đổi hoặc thực tập nghiên cứu.

EduConnect API được xây dựng như một đồ án backend/portfolio dành cho vị trí **Junior Java Backend Developer**. Dự án tập trung vào kiến trúc rõ ràng, API dễ demo, có JWT Security, JPA/Hibernate, Docker và hướng triển khai lên AWS Free Tier.

---

## 1. Bài toán giải quyết

Sinh viên thường phải tìm kiếm cơ hội học tập từ nhiều nguồn khác nhau. EduConnect mô phỏng một nền tảng trung gian nơi:

- Sinh viên tạo hồ sơ cá nhân, ngành học, kỹ năng và GPA.
- Provider/Admin đăng cơ hội học tập.
- Sinh viên tìm kiếm, lưu và ứng tuyển vào cơ hội phù hợp.
- Provider xem danh sách ứng tuyển vào cơ hội do mình đăng.

---

## 2. Tính năng chính

### Authentication & Authorization

- Đăng ký, đăng nhập.
- JWT Authentication.
- Role-based Authorization với 3 role:
  - `STUDENT`
  - `PROVIDER`
  - `ADMIN`

### Student Profile

- Tạo, xem, cập nhật hồ sơ cá nhân.
- Quản lý thông tin trường, ngành, năm tốt nghiệp, GPA, kỹ năng và bio.

### Learning Opportunities

- Provider/Admin tạo, cập nhật, ẩn cơ hội học tập.
- Student/Public xem danh sách và chi tiết cơ hội.
- Tìm kiếm theo keyword, loại cơ hội, ngành học và deadline.

### Bookmark & Application

- Student lưu cơ hội quan tâm.
- Student ứng tuyển vào cơ hội.
- Student xem danh sách đã lưu/đã ứng tuyển.
- Provider xem ứng viên ứng tuyển vào opportunity của mình.

---

## 3. Công nghệ sử dụng

| Nhóm | Công nghệ |
|---|---|
| Language | Java 17 |
| Framework | Spring Boot 3.x |
| API | Spring Web, RESTful API |
| Database | MySQL 8 |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security, JWT |
| Validation | Spring Validation |
| Docs | Swagger/OpenAPI |
| Build | Maven |
| Container | Docker, Docker Compose |
| Cloud demo | AWS EC2 + Amazon RDS Free Tier |

---

## 4. Kiến trúc tổng quan

```text
Client / Swagger / Postman
        |
        v
Controller  -> nhận request, validate DTO, trả ApiResponse
        |
        v
Service     -> xử lý nghiệp vụ, phân quyền nghiệp vụ
        |
        v
Repository  -> Spring Data JPA
        |
        v
MySQL / Amazon RDS
```

Project không cố tình làm microservices ngay từ đầu để tránh over-engineering. Tuy nhiên, code được tách layer rõ ràng để sau này có thể tách module như Auth Service, Opportunity Service hoặc Application Service.

---

## 5. Folder structure

```text
src/main/java/com/example/educonnect
├── config
├── controller
├── dto
│   ├── request
│   └── response
├── entity
├── enums
├── exception
├── mapper
├── repository
├── security
├── service
│   └── impl
└── util
```

---

## 6. Database design

Các bảng chính:

- `users`
- `student_profiles`
- `student_skills`
- `opportunities`
- `opportunity_skills`
- `applications`
- `bookmarks`

Xem ERD chi tiết tại: [`docs/ERD.md`](docs/ERD.md)

---

## 7. API documentation

Sau khi chạy app, mở Swagger UI:

```text
http://localhost:8080/swagger-ui.html
```

Một số endpoint chính:

| Method | Endpoint | Quyền |
|---|---|---|
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/opportunities` | Public |
| GET | `/api/v1/opportunities/{id}` | Public |
| POST | `/api/v1/students/me` | STUDENT |
| PUT | `/api/v1/students/me` | STUDENT |
| POST | `/api/v1/opportunities` | PROVIDER, ADMIN |
| PUT | `/api/v1/opportunities/{id}` | Owner Provider, ADMIN |
| DELETE | `/api/v1/opportunities/{id}` | Owner Provider, ADMIN |
| POST | `/api/v1/opportunities/{id}/bookmark` | STUDENT |
| POST | `/api/v1/opportunities/{id}/apply` | STUDENT |
| GET | `/api/v1/opportunities/{id}/applications` | Owner Provider, ADMIN |

Hướng dẫn test mẫu: [`docs/API_TESTING.md`](docs/API_TESTING.md)
Script smoke test lặp lại được: [`scripts/smoke-test.ps1`](scripts/smoke-test.ps1)

---

## 8. Chạy local bằng Docker Compose

Yêu cầu: đã cài Docker.

```bash
docker compose up --build
```

Sau đó truy cập:

```text
http://localhost:8080/swagger-ui.html
```

Dừng container:

```bash
docker compose down
```

Xóa cả volume database local:

```bash
docker compose down -v
```

---

## 9. Chạy bằng Maven local

Cần có MySQL đang chạy và biến môi trường phù hợp.

```bash
mvn spring-boot:run
```

Biến môi trường mẫu nằm trong file `.env.example`.

---

## 10. Deploy AWS Free Tier

Tóm tắt:

1. Tạo Amazon RDS MySQL Free Tier.
2. Tạo EC2 Ubuntu `t2.micro`.
3. Cài Docker trên EC2.
4. Build image và push lên Docker Hub.
5. Pull image trên EC2.
6. Chạy container với biến môi trường trỏ về RDS.
7. Test Swagger bằng public IP của EC2.

Guide chi tiết: [`docs/AWS_FREE_TIER_DEPLOY.md`](docs/AWS_FREE_TIER_DEPLOY.md)

---

## 11. Demo accounts

Project hiện seed sẵn tài khoản demo trong môi trường dev để phục vụ smoke test và demo nhanh:

- `student@edu.local` / `password123`  
- `provider@edu.local` / `password123`  
- `admin@edu.local` / `password123`

Khi cần tạo thêm tài khoản thử nghiệm mới, có thể dùng endpoint:

```http
POST /api/v1/auth/register
```

Ví dụ role:

```json
{
  "email": "student@educonnect.local",
  "password": "123456",
  "role": "STUDENT"
}
```

Ghi chú: contract hiện đã bao gồm `/api/v1/auth/me`, admin endpoints, `ApplicationResponse` enriched, và fix lazy loading ở service transaction boundary.

## 12. Smoke test environment

- Database: MySQL temp instance trên `127.0.0.1:3307` với schema sạch trước khi chạy script.
- Backend: Spring Boot local, `JPA_DDL_AUTO=update`, cổng `8080`.
- Script: [`scripts/smoke-test.ps1`](scripts/smoke-test.ps1).
- Kết quả tham chiếu: `PASS`, `Failures: 0`.

### Smoke Test

Chạy lại đúng 3 lệnh này trước demo:

```powershell
docker compose up --build
.\scripts\smoke-test.ps1 -BaseUrl "http://localhost:8080"
npm run dev
```

Smoke script kiểm tra các luồng chính:

- Student register/login/profile/bookmark/apply
- Provider tạo opportunity và xem applications
- Admin xem users/opportunities/applications
- Kiểm tra quyền truy cập sai vai trò

Lần chạy trên database sạch đã hoàn tất với kết quả `Failures: 0`.

---

## 13. Phân chia công việc nhóm gợi ý

| Vai trò | Công việc |
|---|---|
| Backend Developer 1 | Auth, JWT, Security rules, Global Exception Handler |
| Backend Developer 2 | Opportunity APIs, search/filter, provider ownership logic |
| Database Designer | Entity relationship, ERD, schema review, data mẫu |
| DevOps/Cloud Engineer | Dockerfile, Docker Compose, Docker Hub, EC2/RDS deploy |
| Tester/Document Writer | Test case, Postman collection, Swagger review, README |

---

## 14. Roadmap phát triển tiếp

- Thêm refresh token.
- Thêm pagination/sorting cho opportunity list.
- Thêm upload CV cho student.
- Thêm dashboard thống kê cho provider/admin.
- Thêm email notification khi application đổi trạng thái.
- Tách service nếu muốn mở rộng theo hướng microservices.
- Thêm Flyway/Liquibase migration thay cho `ddl-auto=update`.
- Viết unit test và integration test bằng Testcontainers.

---

## 15. Gợi ý commit message

```bash
git commit -m "init spring boot educonnect api project"
git commit -m "add user entity and jwt authentication"
git commit -m "add student profile module"
git commit -m "add opportunity management APIs"
git commit -m "add bookmark and application modules"
git commit -m "add docker and compose setup"
git commit -m "docs add readme and aws deployment guide"
```

---

## 15. Ghi chú portfolio

Dự án này thể hiện các kỹ năng backend cốt lõi:

- Thiết kế RESTful API.
- Tách layer Controller/Service/Repository.
- Spring Security + JWT.
- JPA/Hibernate và quan hệ database.
- Global exception handling.
- Docker hóa ứng dụng.
- Cấu hình bằng biến môi trường.
- Deploy cloud cơ bản với EC2 và RDS.
