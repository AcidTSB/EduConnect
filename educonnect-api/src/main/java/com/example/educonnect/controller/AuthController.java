package com.example.educonnect.controller;

import com.example.educonnect.dto.request.LoginRequest;
import com.example.educonnect.dto.request.RegisterRequest;
import com.example.educonnect.dto.response.ApiResponse;
import com.example.educonnect.dto.response.AuthResponse;
import com.example.educonnect.dto.response.UserResponse;
import com.example.educonnect.mapper.EduMapper;
import com.example.educonnect.service.AuthService;
import com.example.educonnect.util.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Controller xử lý đăng ký và đăng nhập.
 * Public endpoints - không cần JWT.
 */
@Tag(name = "01. Authentication", description = "Đăng ký, đăng nhập và lấy JWT token")
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final SecurityUtils securityUtils;
    private final EduMapper mapper;

    @Operation(
        summary = "Đăng ký tài khoản mới",
        description = """
            Tạo tài khoản với 1 trong 3 role: **STUDENT**, **PROVIDER**, **ADMIN**.
            - **STUDENT**: quản lý profile, bookmark và apply opportunity
            - **PROVIDER**: đăng và quản lý learning opportunities
            - **ADMIN**: toàn quyền hệ thống
            """
    )
    @io.swagger.v3.oas.annotations.parameters.RequestBody(
        content = @Content(examples = {
            @ExampleObject(name = "Student", value = """
                {"email": "student@edu.local", "password": "password123", "role": "STUDENT"}
                """),
            @ExampleObject(name = "Provider", value = """
                {"email": "provider@edu.local", "password": "password123", "role": "PROVIDER"}
                """),
            @ExampleObject(name = "Admin", value = """
                {"email": "admin@edu.local", "password": "password123", "role": "ADMIN"}
                """)
        })
    )
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<ApiResponse<UserResponse>> register(@Valid @RequestBody RegisterRequest request) {
        UserResponse user = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Register successfully", user));
    }

    @Operation(
        summary = "Đăng nhập, nhận JWT token",
        description = """
            Login với email và password.
            Response trả về **JWT token** - copy token này để dùng cho các endpoint cần xác thực.
            
            > Ở Swagger UI: click **Authorize** → paste `Bearer <token>`
            """
    )
    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ApiResponse.ok("Login successfully", authService.login(request));
    }

    @GetMapping("/me")
    public ApiResponse<UserResponse> me() {
        return ApiResponse.ok("Success", mapper.toUserResponse(securityUtils.currentUser()));
    }
}
