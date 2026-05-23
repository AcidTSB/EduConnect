# Deploy EduConnect API lên AWS Free Tier

## Kiến trúc triển khai

- EC2 t2.micro Ubuntu: chạy Docker container của Spring Boot API.
- Amazon RDS MySQL Free Tier: database.
- Docker Hub: nơi lưu image.

## 1. Tạo RDS MySQL Free Tier

1. Vào AWS Console > RDS > Create database.
2. Chọn Standard create.
3. Engine: MySQL.
4. Template: Free tier.
5. DB instance identifier: `educonnect-db`.
6. Master username/password: tự đặt và lưu lại.
7. Instance class: loại miễn phí, ví dụ `db.t3.micro` hoặc loại Free Tier đang được AWS hiển thị.
8. Storage: chọn mức nhỏ, không bật Multi-AZ.
9. Tắt Storage Autoscaling nếu bạn không muốn phát sinh rủi ro vượt mức miễn phí.
10. Public access: tùy chọn. Dễ demo thì bật public, nhưng nên giới hạn Security Group chỉ cho EC2 truy cập.

## 2. Tạo EC2 t2.micro Ubuntu

1. Vào EC2 > Launch instance.
2. AMI: Ubuntu Server LTS.
3. Instance type: `t2.micro` hoặc loại đang nằm trong Free Tier.
4. Key pair: tạo/download file `.pem`.
5. Security Group mở:
   - SSH `22` từ IP của bạn.
   - HTTP app `8080` từ IP của bạn hoặc 0.0.0.0/0 nếu chỉ demo ngắn hạn.

## 3. Cấu hình Security Group cho RDS

Inbound rule cho RDS:

- Type: MySQL/Aurora `3306`
- Source: Security Group của EC2

Không nên mở `3306` public cho toàn internet.

## 4. SSH vào EC2

```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@<EC2_PUBLIC_IP>
```

## 5. Cài Docker trên EC2

```bash
sudo apt update
sudo apt install -y docker.io
sudo systemctl enable docker
sudo systemctl start docker
sudo usermod -aG docker ubuntu
newgrp docker
```

## 6. Build và push image lên Docker Hub từ máy local

```bash
docker build -t <dockerhub-username>/educonnect-api:latest .
docker login
docker push <dockerhub-username>/educonnect-api:latest
```

## 7. Pull và chạy container trên EC2

```bash
docker pull <dockerhub-username>/educonnect-api:latest

docker run -d \
  --name educonnect-api \
  -p 8080:8080 \
  -e DB_HOST=<RDS_ENDPOINT> \
  -e DB_PORT=3306 \
  -e DB_NAME=educonnect_db \
  -e DB_USERNAME=<RDS_USERNAME> \
  -e DB_PASSWORD=<RDS_PASSWORD> \
  -e JWT_SECRET=<BASE64_SECRET> \
  -e JWT_EXPIRATION=86400000 \
  <dockerhub-username>/educonnect-api:latest
```

Test:

```text
http://<EC2_PUBLIC_IP>:8080/swagger-ui.html
```

## Lưu ý tránh mất phí

- Chọn Free Tier cho EC2 và RDS.
- Không bật RDS Multi-AZ.
- Không bật Storage Autoscaling nếu có nguy cơ vượt mức miễn phí.
- Không dùng NAT Gateway.
- Không dùng Load Balancer nếu chưa cần.
- Không tạo Elastic IP nếu không cần. Elastic IP có thể bị tính phí nếu EC2 bị stop hoặc không gắn đúng cách.
- Sau khi demo xong, xóa EC2, RDS, snapshot, volume, security group không dùng.
- Kiểm tra Billing Dashboard và AWS Budgets thường xuyên.
