package com.example.educonnect.controller;

import com.example.educonnect.dto.request.ApplicationStatusRequest;
import com.example.educonnect.dto.response.ApiResponse;
import com.example.educonnect.dto.response.ApplicationResponse;
import com.example.educonnect.service.ApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller quản lý ứng tuyển (application).
 *
 * - POST /{id}/apply: STUDENT ứng tuyển vào opportunity
 * - GET /applications/me: STUDENT xem applications của mình
 * - GET /{id}/applications: PROVIDER/ADMIN xem applicants của opportunity
 * - PATCH /applications/{id}/status: PROVIDER/ADMIN cập nhật trạng thái
 */
@Tag(name = "05. Applications", description = "Quản lý ứng tuyển vào cơ hội học tập")
@SecurityRequirement(name = "BearerAuth")
@RestController
@RequiredArgsConstructor
public class ApplicationController {
    private final ApplicationService applicationService;

    @Operation(
        summary = "Ứng tuyển vào cơ hội [STUDENT]",
        description = """
            Sinh viên nộp đơn ứng tuyển vào một learning opportunity.
            - Status ban đầu: **PENDING**
            - Mỗi sinh viên chỉ được apply 1 lần vào mỗi opportunity (trả về 409 nếu đã apply)
            """
    )
    @PostMapping("/api/v1/opportunities/{id}/apply")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<ApiResponse<ApplicationResponse>> apply(@PathVariable Long id) {
        ApplicationResponse application = applicationService.apply(id);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Applied successfully", application));
    }

    @Operation(
        summary = "Danh sách ứng tuyển của tôi [STUDENT]",
        description = "Xem tất cả các opportunity mà sinh viên đang đăng nhập đã nộp đơn, kèm theo trạng thái (PENDING, REVIEWED, ACCEPTED, REJECTED)."
    )
    @GetMapping("/api/v1/applications/me")
    public ApiResponse<List<ApplicationResponse>> getMyApplications() {
        return ApiResponse.ok("Success", applicationService.getMyApplications());
    }

    @Operation(
        summary = "Xem danh sách ứng viên [PROVIDER, ADMIN]",
        description = """
            Lấy danh sách tất cả ứng viên đã nộp đơn vào một opportunity.
            Chỉ provider là chủ của opportunity hoặc ADMIN mới có quyền.
            """
    )
    @GetMapping("/api/v1/opportunities/{id}/applications")
    public ApiResponse<List<ApplicationResponse>> getApplicationsByOpportunity(@PathVariable Long id) {
        return ApiResponse.ok("Success", applicationService.getApplicationsByOpportunity(id));
    }

    @Operation(
        summary = "Cập nhật trạng thái ứng tuyển [PROVIDER, ADMIN]",
        description = """
            Thay đổi trạng thái của một application.
            
            **Luồng trạng thái:**
            PENDING → REVIEWED → ACCEPTED hoặc REJECTED
            
            Chỉ provider là chủ của opportunity liên quan hoặc ADMIN mới có quyền.
            """
    )
    @PatchMapping("/api/v1/applications/{id}/status")
    public ApiResponse<ApplicationResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody ApplicationStatusRequest request) {
        return ApiResponse.ok("Status updated successfully", applicationService.updateStatus(id, request));
    }
}
