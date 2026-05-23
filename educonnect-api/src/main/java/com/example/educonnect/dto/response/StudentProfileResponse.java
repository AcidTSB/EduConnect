package com.example.educonnect.dto.response;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.util.Set;

@Getter @Builder
public class StudentProfileResponse {
    private Long id;
    private String fullName;
    private String email;
    private String university;
    private String major;
    private Integer graduationYear;
    private BigDecimal gpa;
    private Set<String> skills;
    private String bio;
}
