package com.example.educonnect.dto.response;

import com.example.educonnect.enums.ApplicationStatus;
import com.example.educonnect.enums.OpportunityType;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Set;

@Getter @Builder
public class ApplicationResponse {
    private Long id;
    private Long studentId;
    private Long opportunityId;
    private String opportunityTitle;
    private OpportunityType opportunityType;
    private String providerName;
    private String studentName;
    private String studentEmail;
    private String major;
    private BigDecimal gpa;
    private Set<String> skills;
    private ApplicationStatus status;
    private LocalDateTime createdAt;
}
