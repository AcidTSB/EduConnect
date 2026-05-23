package com.example.educonnect.service.impl;

import com.example.educonnect.dto.request.LoginRequest;
import com.example.educonnect.dto.request.RegisterRequest;
import com.example.educonnect.dto.response.AuthResponse;
import com.example.educonnect.dto.response.UserResponse;
import com.example.educonnect.entity.User;
import com.example.educonnect.exception.AppException;
import com.example.educonnect.mapper.EduMapper;
import com.example.educonnect.repository.UserRepository;
import com.example.educonnect.security.CustomUserDetails;
import com.example.educonnect.security.JwtService;
import com.example.educonnect.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final EduMapper mapper;

    @Override
    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new AppException(HttpStatus.CONFLICT, "Email already exists");
        }
        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .enabled(true)
                .build();
        return mapper.toUserResponse(userRepository.save(user));
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AppException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));
        String token = jwtService.generateToken(new CustomUserDetails(user));
        return AuthResponse.builder()
                .token(token).tokenType("Bearer")
                .userId(user.getId()).email(user.getEmail()).role(user.getRole())
                .build();
    }
}
