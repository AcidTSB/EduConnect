package com.example.educonnect.controller;

import com.example.educonnect.dto.request.OpportunityRequest;
import com.example.educonnect.dto.response.ApiResponse;
import com.example.educonnect.dto.response.OpportunityResponse;
import com.example.educonnect.enums.OpportunityType;
import com.example.educonnect.service.OpportunityService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

/**
 * Controller quản lý cơ hội học tập.
 *
 * - GET /opportunities: public (không cần token)
 * - GET /opportunities/{id}: public
 * - POST /opportunities: yêu cầu PROVIDER hoặc ADMIN
 * - PUT /opportunities/{id}: yêu cầu owner hoặc ADMIN
 * - DELETE /opportunities/{id}: yêu cầu owner hoặc ADMIN
 */
@Tag(name = "03. Learning Opportunities", description = "Quản lý cơ hội học tập (học bổng, khóa học, trao đổi, thực tập...)")
@RestController
@RequestMapping("/api/v1/opportunities")
@RequiredArgsConstructor
public class OpportunityController {
    private final OpportunityService opportunityService;

    @Operation(
        summary = "Danh sách cơ hội học tập [Public]",
        description = """
            Lấy danh sách tất cả cơ hội đang được publish (status = PUBLISHED). Hỗ trợ filter:
            - **keyword**: tìm kiếm trong title, description, providerName
            - **type**: SCHOLARSHIP | COURSE | EXCHANGE_PROGRAM | RESEARCH_INTERNSHIP | COMPETITION
            - **major**: lọc theo ngành học
            - **deadlineBefore**: lọc theo hạn nộp (format: `yyyy-MM-dd`)
            
            **Ví dụ:** `GET /api/v1/opportunities?keyword=ai&type=SCHOLARSHIP&major=Computer Science`
            """
    )
    @GetMapping
    public ApiResponse<List<OpportunityResponse>> search(
            @Parameter(description = "Tìm kiếm trong tiêu đề, mô tả, tên đơn vị")
            @RequestParam(required = false) String keyword,
            @Parameter(description = "Loại cơ hội: SCHOLARSHIP, COURSE, EXCHANGE_PROGRAM, RESEARCH_INTERNSHIP, COMPETITION")
            @RequestParam(required = false) OpportunityType type,
            @Parameter(description = "Ngành học yêu cầu")
            @RequestParam(required = false) String major,
            @Parameter(description = "Hạn nộp trước ngày (yyyy-MM-dd), ví dụ: 2025-12-31")
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate deadlineBefore) {
        return ApiResponse.ok("Success", opportunityService.search(keyword, type, major, deadlineBefore));
    }

    @Operation(
        summary = "Chi tiết một cơ hội học tập [Public]",
        description = "Lấy thông tin chi tiết của một opportunity theo ID. Trả về 404 nếu không tồn tại."
    )
    @GetMapping("/{id}")
    public ApiResponse<OpportunityResponse> getById(@PathVariable Long id) {
        return ApiResponse.ok("Success", opportunityService.getById(id));
    }

    @Operation(
        summary = "Tạo cơ hội học tập [PROVIDER, ADMIN]",
        description = """
            Tạo mới một learning opportunity. Chỉ PROVIDER và ADMIN mới có quyền này.
            
            **Các loại cơ hội (type):**
            - `SCHOLARSHIP` - Học bổng
            - `COURSE` - Khóa học
            - `EXCHANGE_PROGRAM` - Chương trình trao đổi
            - `RESEARCH_INTERNSHIP` - Thực tập nghiên cứu
            - `COMPETITION` - Cuộc thi
            """
    )
    @SecurityRequirement(name = "BearerAuth")
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<ApiResponse<OpportunityResponse>> create(
            @Valid @RequestBody OpportunityRequest request) {
        OpportunityResponse created = opportunityService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Opportunity created successfully", created));
    }

    @Operation(
        summary = "Cập nhật cơ hội học tập [Owner PROVIDER, ADMIN]",
        description = "Cập nhật thông tin opportunity. Chỉ người tạo (PROVIDER) hoặc ADMIN mới có quyền."
    )
    @SecurityRequirement(name = "BearerAuth")
    @PutMapping("/{id}")
    public ApiResponse<OpportunityResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody OpportunityRequest request) {
        return ApiResponse.ok("Opportunity updated successfully", opportunityService.update(id, request));
    }

    @Operation(
        summary = "Ẩn/Xóa cơ hội học tập [Owner PROVIDER, ADMIN]",
        description = """
            Ẩn opportunity bằng cách đổi status sang HIDDEN (soft delete). 
            Opportunity bị ẩn sẽ không xuất hiện trong danh sách public.
            Chỉ người tạo hoặc ADMIN mới có quyền.
            """
    )
    @SecurityRequirement(name = "BearerAuth")
    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        opportunityService.delete(id);
        return ApiResponse.ok("Opportunity hidden successfully", null);
    }
}
