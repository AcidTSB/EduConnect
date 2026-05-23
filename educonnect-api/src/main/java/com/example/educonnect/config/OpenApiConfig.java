package com.example.educonnect.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Cấu hình OpenAPI / Swagger UI.
 *
 * Thêm nút "Authorize" vào Swagger UI để nhập JWT Bearer token.
 * Sau khi login, copy token vào đây là có thể test toàn bộ protected endpoints.
 */
@Configuration
public class OpenApiConfig {

    private static final String SECURITY_SCHEME_NAME = "BearerAuth";

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("EduConnect API")
                        .version("1.0.0")
                        .description("""
                                RESTful API cho hệ thống quản lý và kết nối cơ hội học tập dành cho sinh viên.
                                
                                **Demo Accounts** (tạo bằng POST /api/v1/auth/register):
                                - `student@edu.local` / `password123` — role: STUDENT
                                - `provider@edu.local` / `password123` — role: PROVIDER
                                - `admin@edu.local` / `password123` — role: ADMIN
                                
                                **Cách dùng JWT:**
                                1. Login tại `/api/v1/auth/login` → copy `token` trong response
                                2. Click "Authorize" → nhập: `Bearer <token>`
                                3. Test các endpoint cần xác thực
                                """)
                        .contact(new Contact()
                                .name("EduConnect Team")
                                .email("team@educonnect.local"))
                        .license(new License()
                                .name("MIT License")))
                // Định nghĩa scheme Bearer JWT
                .addSecurityItem(new SecurityRequirement().addList(SECURITY_SCHEME_NAME))
                .components(new Components()
                        .addSecuritySchemes(SECURITY_SCHEME_NAME,
                                new SecurityScheme()
                                        .name(SECURITY_SCHEME_NAME)
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")
                                        .description("Nhập JWT token nhận được từ /api/v1/auth/login")));
    }
}
