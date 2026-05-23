package com.example.educonnect.dto.response;

import com.example.educonnect.enums.Role;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter @Builder
public class UserResponse {
    private Long id;
    private String email;
    private Role role;
    private String fullName;
    private String name;
    private LocalDateTime createdAt;
    private String status;
}
