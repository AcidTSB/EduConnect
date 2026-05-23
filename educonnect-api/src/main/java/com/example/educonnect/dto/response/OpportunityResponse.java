package com.example.educonnect.dto.response;

import com.example.educonnect.enums.OpportunityStatus;
import com.example.educonnect.enums.OpportunityType;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;

@Getter @Builder
public class OpportunityResponse {
    private Long id;
    private Long providerId;
    private String title;
    private String description;
    private OpportunityType type;
    private String providerName;
    private String location;
    private boolean online;
    private String majorRequired;
    private Set<String> requiredSkills;
    private LocalDate deadline;
    private String applicationUrl;
    private OpportunityStatus status;
    private Integer applicationsCount;
    // Timestamps - hữu ích cho frontend hiển thị thời gian đăng
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
