package com.example.educonnect.service;

import com.example.educonnect.dto.request.OpportunityRequest;
import com.example.educonnect.dto.response.OpportunityResponse;
import com.example.educonnect.enums.OpportunityType;

import java.time.LocalDate;
import java.util.List;

public interface OpportunityService {
    List<OpportunityResponse> search(String keyword, OpportunityType type, String major, LocalDate deadlineBefore);
    OpportunityResponse getById(Long id);
    OpportunityResponse create(OpportunityRequest request);
    OpportunityResponse update(Long id, OpportunityRequest request);
    void delete(Long id);
}
