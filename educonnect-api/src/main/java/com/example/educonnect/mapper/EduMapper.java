package com.example.educonnect.mapper;

import com.example.educonnect.dto.response.*;
import com.example.educonnect.entity.*;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
public class EduMapper {
    public UserResponse toUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .role(user.getRole())
                .fullName(user.getEmail())
                .name(user.getEmail())
                .createdAt(user.getCreatedAt())
                .status(user.isEnabled() ? "Active" : "Inactive")
                .build();
    }

    public StudentProfileResponse toStudentProfileResponse(StudentProfile profile) {
        return StudentProfileResponse.builder()
                .id(profile.getId())
                .email(profile.getUser().getEmail())
                .fullName(profile.getFullName())
                .university(profile.getUniversity())
                .major(profile.getMajor())
                .graduationYear(profile.getGraduationYear())
                .gpa(profile.getGpa())
                .skills(profile.getSkills())
                .bio(profile.getBio())
                .build();
    }

    public OpportunityResponse toOpportunityResponse(Opportunity opportunity) {
        return toOpportunityResponse(opportunity, 0);
    }

    public OpportunityResponse toOpportunityResponse(Opportunity opportunity, int applicationsCount) {
        return OpportunityResponse.builder()
                .id(opportunity.getId())
                .providerId(opportunity.getProvider().getId())
                .title(opportunity.getTitle())
                .description(opportunity.getDescription())
                .type(opportunity.getType())
                .providerName(opportunity.getProviderName())
                .location(opportunity.getLocation())
                .online(opportunity.isOnline())
                .majorRequired(opportunity.getMajorRequired())
                .requiredSkills(opportunity.getRequiredSkills())
                .deadline(opportunity.getDeadline())
                .applicationUrl(opportunity.getApplicationUrl())
                .status(opportunity.getStatus())
                .applicationsCount(applicationsCount)
                .createdAt(opportunity.getCreatedAt())
                .updatedAt(opportunity.getUpdatedAt())
                .build();
    }

    public ApplicationResponse toApplicationResponse(Application application) {
        return toApplicationResponse(application, null);
    }

    public ApplicationResponse toApplicationResponse(Application application, StudentProfile profile) {
        Set<String> skills = profile != null ? profile.getSkills() : Set.of();
        return ApplicationResponse.builder()
                .id(application.getId())
                .studentId(application.getStudent().getId())
                .opportunityId(application.getOpportunity().getId())
                .opportunityTitle(application.getOpportunity().getTitle())
                .opportunityType(application.getOpportunity().getType())
                .providerName(application.getOpportunity().getProviderName())
                .studentName(profile != null ? profile.getFullName() : application.getStudent().getEmail())
                .studentEmail(application.getStudent().getEmail())
                .major(profile != null ? profile.getMajor() : null)
                .gpa(profile != null ? profile.getGpa() : null)
                .skills(skills)
                .status(application.getStatus())
                .createdAt(application.getCreatedAt())
                .build();
    }
}
