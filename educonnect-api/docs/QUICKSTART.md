# ⚡ QUICKSTART - Chạy EduConnect API trong 5 phút

Hướng dẫn nhanh nhất để khởi chạy ứng dụng.

---

## 🚀 Cách 1: Docker Compose (Khuyến nghị - 2 phút)

**Yêu cầu:** Docker & Docker Compose đã cài

```bash
# 1. Clone project
git clone <repo-url>
cd educonnect-api

# 2. Chạy
docker compose up --build

# 3. Mở browser
http://localhost:8080/swagger-ui.html
```

✅ **Done!** Toàn bộ stack (MySQL + Spring Boot) chạy.

---

## 🛠️ Cách 2: Maven + Docker (3 phút)

**Yêu cầu:** Java 17+, Maven 3.9+, Docker

```bash
# 1. Chạy MySQL
docker compose up mysql -d

# 2. Build & run app
mvn clean spring-boot:run

# 3. Swagger
http://localhost:8080/swagger-ui.html
```

---

## 📝 Tạo Tài Khoản Demo

Thích hợp chạy từ terminal hoặc Postman/Swagger UI.

### 1️⃣ Register Student

```bash
curl -X POST http://localhost:8080/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@edu.local",
    "password": "password123",
    "role": "STUDENT"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Register successfully",
  "data": {
    "id": 1,
    "email": "student@edu.local",
    "role": "STUDENT"
  }
}
```

### 2️⃣ Register Provider

```bash
curl -X POST http://localhost:8080/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "provider@edu.local",
    "password": "password123",
    "role": "PROVIDER"
  }'
```

### 3️⃣ Login để lấy JWT Token

```bash
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "provider@edu.local",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Login successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJwcm92aWRlckBlZHUubG9jYWwiLCJpYXQiOjE3MTYyNzc3OTIsImV4cCI6MTcxNjM2NDE5Mn0...",
    "tokenType": "Bearer",
    "userId": 2,
    "email": "provider@edu.local",
    "role": "PROVIDER"
  }
}
```

**Lưu token này để dùng lát!**

---

## 🎯 Quick Endpoint Test

### 4️⃣ Tạo Opportunity (Provider)

```bash
curl -X POST http://localhost:8080/api/v1/opportunities \
  -H "Authorization: Bearer <PROVIDER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "AI Research Internship",
    "description": "Thực tập nghiên cứu AI",
    "type": "RESEARCH_INTERNSHIP",
    "providerName": "Tech Lab",
    "location": "Ho Chi Minh",
    "online": false,
    "majorRequired": "Computer Science",
    "requiredSkills": ["Python", "Machine Learning"],
    "deadline": "2025-12-31",
    "applicationUrl": "https://example.com/apply",
    "status": "OPEN"
  }'
```

### 5️⃣ Danh sách Opportunities (Public)

```bash
curl -X GET "http://localhost:8080/api/v1/opportunities" \
  -H "Content-Type: application/json"
```

### 6️⃣ Tạo Student Profile (Student)

```bash
curl -X POST http://localhost:8080/api/v1/students/me \
  -H "Authorization: Bearer <STUDENT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Nguyen Van A",
    "university": "HCMUT",
    "major": "Computer Science",
    "graduationYear": 2025,
    "gpa": 3.5,
    "skills": ["Java", "Python", "Spring Boot"],
    "bio": "Passionate about AI and backend development"
  }'
```

### 7️⃣ Apply/Ứng Tuyển (Student)

```bash
curl -X POST http://localhost:8080/api/v1/opportunities/1/apply \
  -H "Authorization: Bearer <STUDENT_TOKEN>" \
  -H "Content-Type: application/json"
```

### 8️⃣ Bookmark Opportunity (Student)

```bash
curl -X POST http://localhost:8080/api/v1/opportunities/1/bookmark \
  -H "Authorization: Bearer <STUDENT_TOKEN>"
```

### 9️⃣ Xem Applications (Provider/Admin)

```bash
curl -X GET http://localhost:8080/api/v1/opportunities/1/applications \
  -H "Authorization: Bearer <PROVIDER_TOKEN>"
```

### 🔟 Update Application Status (Provider/Admin)

```bash
curl -X PATCH http://localhost:8080/api/v1/applications/1/status \
  -H "Authorization: Bearer <PROVIDER_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "ACCEPTED"
  }'
```

---

## 🌐 Swagger UI

Truy cập: **http://localhost:8080/swagger-ui.html**

- ✅ Xem tất cả endpoints
- ✅ Test request/response
- ✅ Xem response schema
- ✅ Authorize dengan JWT token

**Cách authorize ở Swagger:**
1. Click "Authorize" (khóa)
2. Paste: `Bearer <TOKEN>`
3. Click "Authorize"
4. Thử endpoints

---

## 📚 Postman Collection

1. Import `docs/EduConnect.postman_collection.json` vào Postman
2. Set variable: `base_url = http://localhost:8080`
3. Set variable: `token = <JWT_TOKEN>`
4. Chạy requests

---

## 🛑 Dừng Ứng Dụng

```bash
# Docker Compose
docker compose down

# Xóa cả database
docker compose down -v
```

---

## ❓ Troubleshooting

### Port 8080 đã bị sử dụng?

```bash
# Tìm process trên port 8080
lsof -i :8080  # macOS/Linux
netstat -ano | findstr :8080  # Windows

# Kill process
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows

# Hoặc chỉnh port trong application.yml
SERVER_PORT=8081 docker compose up
```

### Database connection failed?

```bash
# Kiểm tra MySQL container
docker ps

# Logs
docker logs educonnect-mysql

# Rebuild
docker compose down -v
docker compose up --build
```

### JWT Token expired?

Lấy token mới bằng login endpoint.

---

## 🎓 Tiếp Theo?

- 📖 Xem [README.md](../README.md) để hiểu full project
- 📡 Xem [API_TESTING.md](API_TESTING.md) để test chi tiết
- ☁️ Xem [AWS_FREE_TIER_DEPLOY.md](AWS_FREE_TIER_DEPLOY.md) để deploy lên AWS
- 👥 Xem [TEAM_COLLABORATION.md](../TEAM_COLLABORATION.md) để làm việc nhóm

---

**Happy hacking! 🚀**
