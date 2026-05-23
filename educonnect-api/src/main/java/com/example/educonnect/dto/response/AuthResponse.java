package com.example.educonnect.dto.response;

import com.example.educonnect.enums.Role;
import lombok.Builder;
import lombok.Getter;

@Getter @Builder
public class AuthResponse {
    private String token;
    private String tokenType;
    private Long userId;
    private String email;
    private Role role;
}
