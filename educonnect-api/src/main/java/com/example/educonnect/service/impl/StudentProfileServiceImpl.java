package com.example.educonnect.service.impl;

import com.example.educonnect.dto.request.StudentProfileRequest;
import com.example.educonnect.dto.response.StudentProfileResponse;
import com.example.educonnect.entity.StudentProfile;
import com.example.educonnect.entity.User;
import com.example.educonnect.enums.Role;
import com.example.educonnect.exception.AppException;
import com.example.educonnect.mapper.EduMapper;
import com.example.educonnect.repository.StudentProfileRepository;
import com.example.educonnect.service.StudentProfileService;
import com.example.educonnect.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;

@Service
@RequiredArgsConstructor
@Transactional
public class StudentProfileServiceImpl implements StudentProfileService {
    private final StudentProfileRepository profileRepository;
    private final SecurityUtils securityUtils;
    private final EduMapper mapper;

    @Override
    public StudentProfileResponse getMe() {
        User user = requireStudent();
        StudentProfile profile = profileRepository.findByUser(user)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Profile not found"));
        return mapper.toStudentProfileResponse(profile);
    }

    @Override
    public StudentProfileResponse createMe(StudentProfileRequest request) {
        User user = requireStudent();
        if (profileRepository.findByUser(user).isPresent()) {
            throw new AppException(HttpStatus.CONFLICT, "Profile already exists");
        }
        StudentProfile profile = StudentProfile.builder().user(user).build();
        apply(profile, request);
        return mapper.toStudentProfileResponse(profileRepository.save(profile));
    }

    @Override
    public StudentProfileResponse updateMe(StudentProfileRequest request) {
        User user = requireStudent();
        StudentProfile profile = profileRepository.findByUser(user)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Profile not found"));
        apply(profile, request);
        return mapper.toStudentProfileResponse(profileRepository.save(profile));
    }

    private void apply(StudentProfile profile, StudentProfileRequest request) {
        profile.setFullName(request.getFullName());
        profile.setUniversity(request.getUniversity());
        profile.setMajor(request.getMajor());
        profile.setGraduationYear(request.getGraduationYear());
        profile.setGpa(request.getGpa());
        profile.setSkills(request.getSkills() == null ? new HashSet<>() : request.getSkills());
        profile.setBio(request.getBio());
    }

    private User requireStudent() {
        User user = securityUtils.currentUser();
        if (user.getRole() != Role.STUDENT) {
            throw new AppException(HttpStatus.FORBIDDEN, "Only STUDENT can manage student profile");
        }
        return user;
    }
}
