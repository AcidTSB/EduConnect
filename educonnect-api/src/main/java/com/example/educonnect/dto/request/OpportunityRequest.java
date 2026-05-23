package com.example.educonnect.dto.request;

import com.example.educonnect.enums.OpportunityStatus;
import com.example.educonnect.enums.OpportunityType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.Set;

@Getter @Setter
public class OpportunityRequest {
    @NotBlank
    private String title;
    @NotBlank
    private String description;
    @NotNull
    private OpportunityType type;
    @NotBlank
    private String providerName;
    private String location;
    private boolean online;
    private String majorRequired;
    private Set<String> requiredSkills;
    private LocalDate deadline;
    private String applicationUrl;
    private OpportunityStatus status;
}
