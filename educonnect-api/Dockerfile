# ─────────────────────────────────────────────────────────────────
# Stage 1: Build
# Dùng Maven với JDK 17 để compile và build JAR
# ─────────────────────────────────────────────────────────────────
FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copy pom.xml trước để tận dụng Docker layer caching
# Nếu pom.xml không thay đổi, Docker sẽ skip bước download dependencies
COPY pom.xml .
RUN mvn -q dependency:go-offline -DskipTests

# Copy source code và build
COPY src ./src
RUN mvn -q package -DskipTests

# ─────────────────────────────────────────────────────────────────
# Stage 2: Runtime
# Chỉ dùng JRE (không cần JDK) → image nhỏ hơn ~200MB so với full JDK
# eclipse-temurin:17-jre ~ 200MB vs eclipse-temurin:17 ~ 400MB
# ─────────────────────────────────────────────────────────────────
FROM eclipse-temurin:17-jre-alpine

# Tạo user không có quyền root - best practice về security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

# Copy JAR từ build stage
COPY --from=build /app/target/*.jar app.jar

# Đổi owner về user appuser
RUN chown appuser:appgroup app.jar

# Switch sang non-root user
USER appuser

# Port mà app lắng nghe
EXPOSE 8080

# Cấu hình JVM cho container nhỏ (tối ưu cho EC2 t2.micro 1GB RAM)
# -XX:+UseContainerSupport: JVM nhận biết giới hạn memory của container
# -XX:MaxRAMPercentage=75.0: Dùng tối đa 75% RAM container cho JVM heap
ENTRYPOINT ["java", \
  "-XX:+UseContainerSupport", \
  "-XX:MaxRAMPercentage=75.0", \
  "-Djava.security.egd=file:/dev/./urandom", \
  "-jar", "app.jar"]
