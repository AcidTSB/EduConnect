# EduConnect Web

Frontend React/Vite của EduConnect trong đồ án triển khai trên AWS EC2, Amazon RDS và Docker.

## Chạy dự án

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:5173`.

## Cấu hình môi trường

Tạo file `.env` và điền các biến sau:

```bash
VITE_API_BASE_URL=http://localhost:8080
VITE_USE_MOCK=true
```

- Khi `VITE_USE_MOCK=true`, app dùng mock data localStorage hiện có.
- Khi `VITE_USE_MOCK=false`, app gọi Spring Boot REST API thật qua `VITE_API_BASE_URL`.
- Nếu chưa cấu hình gì, app vẫn ưu tiên mock mode để tránh chặn UI.

Nếu chạy với backend thật trên EC2 hoặc local, giữ `VITE_API_BASE_URL` trỏ về host gốc của backend; service layer đã tự ghép `/api/v1`.

## Script

- `npm run dev`: chạy môi trường phát triển
- `npm run build`: build production
- `npm run preview`: preview bản build

## Phạm vi

- Giữ nguyên UI/UX hiện tại
- Có service layer cho mock mode và backend thật
- Auth, role routing, danh sách và form cơ bản đều có thể chạy qua API.
- Đây là frontend của case study cloud, không phải một sản phẩm SaaS hoàn chỉnh.
