package com.example.educonnect.controller;

import com.example.educonnect.dto.response.ApiResponse;
import com.example.educonnect.dto.response.ApplicationResponse;
import com.example.educonnect.dto.response.OpportunityResponse;
import com.example.educonnect.dto.response.UserResponse;
import com.example.educonnect.entity.Application;
import com.example.educonnect.entity.Opportunity;
import com.example.educonnect.entity.StudentProfile;
import com.example.educonnect.entity.User;
import com.example.educonnect.mapper.EduMapper;
import com.example.educonnect.repository.ApplicationRepository;
import com.example.educonnect.repository.OpportunityRepository;
import com.example.educonnect.repository.StudentProfileRepository;
import com.example.educonnect.repository.UserRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Tag(name = "06. Admin", description = "Quản trị người dùng, opportunity và application")
@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    private final UserRepository userRepository;
    private final OpportunityRepository opportunityRepository;
    private final ApplicationRepository applicationRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final EduMapper mapper;

    @GetMapping("/users")
    @Transactional(readOnly = true)
    public ApiResponse<List<UserResponse>> getUsers() {
        List<UserResponse> users = userRepository.findAll().stream()
                .map(mapper::toUserResponse)
                .toList();
        return ApiResponse.ok("Success", users);
    }

    @GetMapping("/opportunities")
    @Transactional(readOnly = true)
    public ApiResponse<List<OpportunityResponse>> getOpportunities() {
        List<OpportunityResponse> opportunities = opportunityRepository.findAll().stream()
                .map(opportunity -> mapper.toOpportunityResponse(opportunity, applicationRepository.findByOpportunity(opportunity).size()))
                .toList();
        return ApiResponse.ok("Success", opportunities);
    }

    @GetMapping("/applications")
    @Transactional(readOnly = true)
    public ApiResponse<List<ApplicationResponse>> getApplications() {
        List<ApplicationResponse> applications = applicationRepository.findAll().stream()
                .map(this::toApplicationResponse)
                .toList();
        return ApiResponse.ok("Success", applications);
    }

    private ApplicationResponse toApplicationResponse(Application application) {
        StudentProfile profile = studentProfileRepository.findByUser(application.getStudent()).orElse(null);
        return mapper.toApplicationResponse(application, profile);
    }
}