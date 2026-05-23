package com.example.educonnect.controller;

import com.example.educonnect.dto.response.ApiResponse;
import com.example.educonnect.dto.response.OpportunityResponse;
import com.example.educonnect.service.BookmarkService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller quản lý bookmark (lưu cơ hội quan tâm).
 * Tất cả endpoint yêu cầu role STUDENT.
 */
@Tag(name = "04. Bookmarks", description = "Lưu cơ hội học tập quan tâm (yêu cầu role STUDENT)")
@SecurityRequirement(name = "BearerAuth")
@RestController
@RequiredArgsConstructor
public class BookmarkController {
    private final BookmarkService bookmarkService;

    @Operation(
        summary = "Lưu bookmark cơ hội [STUDENT]",
        description = "Thêm một opportunity vào danh sách quan tâm. Nếu đã bookmark rồi thì bỏ qua (idempotent)."
    )
    @PostMapping("/api/v1/opportunities/{id}/bookmark")
    public ApiResponse<Void> bookmark(@PathVariable Long id) {
        bookmarkService.bookmark(id);
        return ApiResponse.ok("Bookmarked successfully", null);
    }

    @Operation(
        summary = "Xóa bookmark [STUDENT]",
        description = "Bỏ lưu một opportunity khỏi danh sách quan tâm. Nếu chưa bookmark thì bỏ qua."
    )
    @DeleteMapping("/api/v1/opportunities/{id}/bookmark")
    public ApiResponse<Void> unbookmark(@PathVariable Long id) {
        bookmarkService.unbookmark(id);
        return ApiResponse.ok("Bookmark removed successfully", null);
    }

    @Operation(
        summary = "Danh sách bookmark của tôi [STUDENT]",
        description = "Lấy tất cả cơ hội mà sinh viên đang đăng nhập đã bookmark."
    )
    @GetMapping("/api/v1/bookmarks/me")
    public ApiResponse<List<OpportunityResponse>> getMyBookmarks() {
        return ApiResponse.ok("Success", bookmarkService.getMyBookmarks());
    }
}
