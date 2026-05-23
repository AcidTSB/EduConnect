package com.example.educonnect.controller;

import com.example.educonnect.dto.request.StudentProfileRequest;
import com.example.educonnect.dto.response.ApiResponse;
import com.example.educonnect.dto.response.StudentProfileResponse;
import com.example.educonnect.service.StudentProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Controller quản lý hồ sơ sinh viên.
 * Tất cả endpoint yêu cầu role STUDENT.
 */
@Tag(name = "02. Student Profile", description = "Quản lý hồ sơ cá nhân của sinh viên (yêu cầu role STUDENT)")
@SecurityRequirement(name = "BearerAuth")
@RestController
@RequestMapping("/api/v1/students")
@RequiredArgsConstructor
public class StudentProfileController {
    private final StudentProfileService studentProfileService;

    @Operation(
        summary = "Xem hồ sơ của tôi",
        description = "Lấy thông tin hồ sơ cá nhân của sinh viên đang đăng nhập. Trả về 404 nếu chưa tạo hồ sơ."
    )
    @GetMapping("/me")
    public ApiResponse<StudentProfileResponse> getMyProfile() {
        return ApiResponse.ok("Success", studentProfileService.getMe());
    }

    @Operation(
        summary = "Tạo hồ sơ cá nhân",
        description = "Tạo hồ sơ sinh viên lần đầu. Mỗi tài khoản chỉ được tạo 1 hồ sơ (trả về 409 nếu đã tồn tại)."
    )
    @PostMapping("/me")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<ApiResponse<StudentProfileResponse>> createProfile(
            @Valid @RequestBody StudentProfileRequest request) {
        StudentProfileResponse profile = studentProfileService.createMe(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Profile created successfully", profile));
    }

    @Operation(
        summary = "Cập nhật hồ sơ cá nhân",
        description = "Cập nhật thông tin hồ sơ (fullName, university, major, GPA, skills, bio)."
    )
    @PutMapping("/me")
    public ApiResponse<StudentProfileResponse> updateProfile(
            @Valid @RequestBody StudentProfileRequest request) {
        return ApiResponse.ok("Profile updated successfully", studentProfileService.updateMe(request));
    }
}
