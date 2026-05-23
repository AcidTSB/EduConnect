package com.example.educonnect.service.impl;

import com.example.educonnect.dto.request.ApplicationStatusRequest;
import com.example.educonnect.dto.response.ApplicationResponse;
import com.example.educonnect.entity.Application;
import com.example.educonnect.entity.Opportunity;
import com.example.educonnect.entity.StudentProfile;
import com.example.educonnect.entity.User;
import com.example.educonnect.enums.ApplicationStatus;
import com.example.educonnect.enums.Role;
import com.example.educonnect.exception.AppException;
import com.example.educonnect.mapper.EduMapper;
import com.example.educonnect.repository.ApplicationRepository;
import com.example.educonnect.repository.OpportunityRepository;
import com.example.educonnect.repository.StudentProfileRepository;
import com.example.educonnect.service.ApplicationService;
import com.example.educonnect.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ApplicationServiceImpl implements ApplicationService {
    private final ApplicationRepository applicationRepository;
    private final OpportunityRepository opportunityRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final SecurityUtils securityUtils;
    private final EduMapper mapper;

    @Override
    public ApplicationResponse apply(Long opportunityId) {
        User student = requireStudent();
        Opportunity opportunity = findOpportunity(opportunityId);
        if (applicationRepository.existsByStudentAndOpportunity(student, opportunity)) {
            throw new AppException(HttpStatus.CONFLICT, "You already applied to this opportunity");
        }
        Application application = Application.builder()
                .student(student)
                .opportunity(opportunity)
                .status(ApplicationStatus.PENDING)
                .build();
        return toApplicationResponse(applicationRepository.save(application));
    }

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationResponse> getMyApplications() {
        User student = requireStudent();
        return applicationRepository.findByStudent(student).stream().map(this::toApplicationResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ApplicationResponse> getApplicationsByOpportunity(Long opportunityId) {
        User user = securityUtils.currentUser();
        Opportunity opportunity = findOpportunity(opportunityId);
        if (user.getRole() != Role.ADMIN && !(user.getRole() == Role.PROVIDER && user.getId().equals(opportunity.getProvider().getId()))) {
            throw new AppException(HttpStatus.FORBIDDEN, "Only owner provider or ADMIN can view applications");
        }
        return applicationRepository.findByOpportunity(opportunity).stream().map(this::toApplicationResponse).toList();
    }

    @Override
    @Transactional
    public ApplicationResponse updateStatus(Long applicationId, ApplicationStatusRequest request) {
        User user = securityUtils.currentUser();
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Application not found"));
        
        if (user.getRole() != Role.ADMIN && !(user.getRole() == Role.PROVIDER && user.getId().equals(application.getOpportunity().getProvider().getId()))) {
            throw new AppException(HttpStatus.FORBIDDEN, "Only owner provider or ADMIN can update application status");
        }
        
        application.setStatus(request.getStatus());
        return toApplicationResponse(applicationRepository.save(application));
    }

    private User requireStudent() {
        User user = securityUtils.currentUser();
        if (user.getRole() != Role.STUDENT) throw new AppException(HttpStatus.FORBIDDEN, "Only STUDENT can apply");
        return user;
    }

    private Opportunity findOpportunity(Long id) {
        return opportunityRepository.findById(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Opportunity not found"));
    }

    private ApplicationResponse toApplicationResponse(Application application) {
        StudentProfile profile = studentProfileRepository.findByUser(application.getStudent()).orElse(null);
        return mapper.toApplicationResponse(application, profile);
    }
}
