package com.example.educonnect.service;

import com.example.educonnect.dto.request.LoginRequest;
import com.example.educonnect.dto.request.RegisterRequest;
import com.example.educonnect.dto.response.AuthResponse;
import com.example.educonnect.dto.response.UserResponse;

public interface AuthService {
    UserResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
