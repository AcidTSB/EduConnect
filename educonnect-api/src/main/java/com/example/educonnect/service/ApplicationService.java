package com.example.educonnect.service;

import com.example.educonnect.dto.request.ApplicationStatusRequest;
import com.example.educonnect.dto.response.ApplicationResponse;
import java.util.List;

public interface ApplicationService {
    ApplicationResponse apply(Long opportunityId);
    List<ApplicationResponse> getMyApplications();
    List<ApplicationResponse> getApplicationsByOpportunity(Long opportunityId);
    ApplicationResponse updateStatus(Long applicationId, ApplicationStatusRequest request);
}
