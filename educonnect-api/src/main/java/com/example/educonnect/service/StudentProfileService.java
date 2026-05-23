package com.example.educonnect.service;

import com.example.educonnect.dto.request.StudentProfileRequest;
import com.example.educonnect.dto.response.StudentProfileResponse;

public interface StudentProfileService {
    StudentProfileResponse getMe();
    StudentProfileResponse createMe(StudentProfileRequest request);
    StudentProfileResponse updateMe(StudentProfileRequest request);
}
