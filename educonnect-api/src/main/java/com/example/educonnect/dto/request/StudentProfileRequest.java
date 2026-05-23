package com.example.educonnect.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Set;

@Getter @Setter
public class StudentProfileRequest {
    @NotBlank
    private String fullName;
    private String university;
    private String major;
    private Integer graduationYear;
    private BigDecimal gpa;
    private Set<String> skills;
    private String bio;
}
