package com.example.educonnect.exception;

import com.example.educonnect.dto.response.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.validation.FieldError;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.util.stream.Collectors;

/**
 * Global Exception Handler - Xử lý tất cả exception theo chuẩn thống nhất.
 *
 * Response format:
 * {
 *   "success": false,
 *   "message": "Mô tả lỗi",
 *   "data": null
 * }
 *
 * HTTP Status codes:
 * 400 - Bad Request (validation, request format)
 * 401 - Unauthorized (chưa đăng nhập hoặc token không hợp lệ)
 * 403 - Forbidden (không có quyền)
 * 404 - Not Found
 * 405 - Method Not Allowed
 * 409 - Conflict (email đã tồn tại, đã apply rồi...)
 * 500 - Internal Server Error
 */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * AppException - Business logic errors (404, 409, 403, etc.)
     * Đây là loại exception chủ yếu của ứng dụng.
     */
    @ExceptionHandler(AppException.class)
    public ResponseEntity<ApiResponse<Void>> handleAppException(AppException ex) {
        log.warn("AppException: {} - {}", ex.getStatus(), ex.getMessage());
        return ResponseEntity.status(ex.getStatus())
                .body(ApiResponse.error(ex.getMessage()));
    }

    /**
     * MethodArgumentNotValidException - Lỗi validation từ @Valid annotation
     * Gộp tất cả lỗi validation thành 1 message.
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Void>> handleValidation(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().stream()
                .map(FieldError::getDefaultMessage)
                .collect(Collectors.joining(", "));
        log.debug("Validation error: {}", message);
        return ResponseEntity.badRequest()
                .body(ApiResponse.error(message));
    }

    /**
     * BadCredentialsException - Sai email hoặc password khi login
     */
    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ApiResponse<Void>> handleBadCredentials(BadCredentialsException ex) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(ApiResponse.error("Invalid email or password"));
    }

    /**
     * DisabledException - Tài khoản bị vô hiệu hóa
     */
    @ExceptionHandler(DisabledException.class)
    public ResponseEntity<ApiResponse<Void>> handleDisabled(DisabledException ex) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(ApiResponse.error("Account is disabled. Please contact administrator."));
    }

    /**
     * AccessDeniedException - Không có quyền truy cập
     * (Thường do @PreAuthorize hoặc hasRole())
     */
    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ApiResponse<Void>> handleAccessDenied(AccessDeniedException ex) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(ApiResponse.error("Access denied. You don't have permission to perform this action."));
    }

    /**
     * HttpMessageNotReadableException - Body không đúng format JSON
     */
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiResponse<Void>> handleNotReadable(HttpMessageNotReadableException ex) {
        String message = "Invalid request body. Please check JSON format and enum values.";
        // Thêm gợi ý nếu là lỗi enum
        if (ex.getMessage() != null && ex.getMessage().contains("not one of the values")) {
            message = "Invalid enum value. Please check the API documentation for valid values.";
        }
        return ResponseEntity.badRequest()
                .body(ApiResponse.error(message));
    }

    /**
     * MethodArgumentTypeMismatchException - PathVariable hoặc RequestParam sai kiểu
     * Ví dụ: /opportunities/abc (cần Long)
     */
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ApiResponse<Void>> handleTypeMismatch(MethodArgumentTypeMismatchException ex) {
        String message = String.format("Invalid value '%s' for parameter '%s'", ex.getValue(), ex.getName());
        return ResponseEntity.badRequest()
                .body(ApiResponse.error(message));
    }

    /**
     * MissingServletRequestParameterException - Thiếu required request param
     */
    @ExceptionHandler(MissingServletRequestParameterException.class)
    public ResponseEntity<ApiResponse<Void>> handleMissingParam(MissingServletRequestParameterException ex) {
        return ResponseEntity.badRequest()
                .body(ApiResponse.error("Missing required parameter: " + ex.getParameterName()));
    }

    /**
     * HttpRequestMethodNotSupportedException - Sai HTTP method
     * Ví dụ: POST đến endpoint chỉ hỗ trợ GET
     */
    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<ApiResponse<Void>> handleMethodNotSupported(HttpRequestMethodNotSupportedException ex) {
        return ResponseEntity.status(HttpStatus.METHOD_NOT_ALLOWED)
                .body(ApiResponse.error("HTTP method '" + ex.getMethod() + "' is not supported for this endpoint"));
    }

    /**
     * Exception - Catch-all cho mọi lỗi không được xử lý
     * Log đầy đủ để debug, nhưng trả về message generic cho client.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleOther(Exception ex) {
        log.error("Unexpected error: {}", ex.getMessage(), ex);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("An unexpected error occurred. Please try again later."));
    }
}
