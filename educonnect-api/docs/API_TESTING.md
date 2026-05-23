# Hướng dẫn test nhanh API

Swagger UI: `http://localhost:8080/swagger-ui.html`

## 1. Register Provider

```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "provider@educonnect.local",
  "password": "123456",
  "role": "PROVIDER"
}
```

## 2. Login Provider

```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "provider@educonnect.local",
  "password": "123456"
}
```

Copy `data.token`, sau đó Authorize trên Swagger bằng:

```text
Bearer <token>
```

## 3. Tạo opportunity

```http
POST /api/v1/opportunities
Authorization: Bearer <provider-token>
Content-Type: application/json

{
  "title": "AI Research Internship 2026",
  "description": "Thực tập nghiên cứu AI dành cho sinh viên năm 3-4.",
  "type": "RESEARCH_INTERNSHIP",
  "providerName": "Edu Lab Vietnam",
  "location": "Ho Chi Minh City",
  "online": false,
  "majorRequired": "Computer Science",
  "requiredSkills": ["Java", "Python", "Machine Learning"],
  "deadline": "2026-08-30",
  "applicationUrl": "https://example.com/apply",
  "status": "PUBLISHED"
}
```

## 4. Register/Login Student rồi apply

```http
POST /api/v1/opportunities/1/apply
Authorization: Bearer <student-token>
```
