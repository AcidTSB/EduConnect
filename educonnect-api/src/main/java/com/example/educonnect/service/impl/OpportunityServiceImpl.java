package com.example.educonnect.service.impl;

import com.example.educonnect.dto.request.OpportunityRequest;
import com.example.educonnect.dto.response.OpportunityResponse;
import com.example.educonnect.entity.Opportunity;
import com.example.educonnect.entity.User;
import com.example.educonnect.enums.OpportunityStatus;
import com.example.educonnect.enums.OpportunityType;
import com.example.educonnect.enums.Role;
import com.example.educonnect.exception.AppException;
import com.example.educonnect.mapper.EduMapper;
import com.example.educonnect.repository.OpportunityRepository;
import com.example.educonnect.service.OpportunityService;
import com.example.educonnect.util.SecurityUtils;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OpportunityServiceImpl implements OpportunityService {
    private final OpportunityRepository opportunityRepository;
    private final SecurityUtils securityUtils;
    private final EduMapper mapper;

    @Override
    public List<OpportunityResponse> search(String keyword, OpportunityType type, String major, LocalDate deadlineBefore) {
        return opportunityRepository.findAll((root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(cb.equal(root.get("status"), OpportunityStatus.PUBLISHED));
            if (keyword != null && !keyword.isBlank()) {
                String like = "%" + keyword.toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("title")), like),
                        cb.like(cb.lower(root.get("description")), like),
                        cb.like(cb.lower(root.get("providerName")), like)
                ));
            }
            if (type != null) predicates.add(cb.equal(root.get("type"), type));
            if (major != null && !major.isBlank()) predicates.add(cb.like(cb.lower(root.get("majorRequired")), "%" + major.toLowerCase() + "%"));
            if (deadlineBefore != null) predicates.add(cb.lessThanOrEqualTo(root.get("deadline"), deadlineBefore));
            return cb.and(predicates.toArray(new Predicate[0]));
        }).stream().map(mapper::toOpportunityResponse).toList();
    }

    @Override
    public OpportunityResponse getById(Long id) {
        Opportunity opportunity = findOpportunity(id);
        if (opportunity.getStatus() != OpportunityStatus.PUBLISHED) {
            User user = null;
            try { user = securityUtils.currentUser(); } catch (Exception ignored) {}
            boolean canView = user != null && (user.getRole() == Role.ADMIN || user.getId().equals(opportunity.getProvider().getId()));
            if (!canView) throw new AppException(HttpStatus.NOT_FOUND, "Opportunity not found");
        }
        return mapper.toOpportunityResponse(opportunity);
    }

    @Override
    public OpportunityResponse create(OpportunityRequest request) {
        User user = securityUtils.currentUser();
        if (user.getRole() != Role.PROVIDER && user.getRole() != Role.ADMIN) {
            throw new AppException(HttpStatus.FORBIDDEN, "Only PROVIDER or ADMIN can create opportunities");
        }
        Opportunity opportunity = Opportunity.builder().provider(user).build();
        apply(opportunity, request);
        if (opportunity.getStatus() == null) opportunity.setStatus(OpportunityStatus.PUBLISHED);
        return mapper.toOpportunityResponse(opportunityRepository.save(opportunity));
    }

    @Override
    public OpportunityResponse update(Long id, OpportunityRequest request) {
        Opportunity opportunity = findOpportunity(id);
        requireOwnerOrAdmin(opportunity);
        apply(opportunity, request);
        return mapper.toOpportunityResponse(opportunityRepository.save(opportunity));
    }

    @Override
    public void delete(Long id) {
        Opportunity opportunity = findOpportunity(id);
        requireOwnerOrAdmin(opportunity);
        opportunity.setStatus(OpportunityStatus.HIDDEN);
        opportunityRepository.save(opportunity);
    }

    private void apply(Opportunity opportunity, OpportunityRequest request) {
        opportunity.setTitle(request.getTitle());
        opportunity.setDescription(request.getDescription());
        opportunity.setType(request.getType());
        opportunity.setProviderName(request.getProviderName());
        opportunity.setLocation(request.getLocation());
        opportunity.setOnline(request.isOnline());
        opportunity.setMajorRequired(request.getMajorRequired());
        opportunity.setRequiredSkills(request.getRequiredSkills() == null ? new HashSet<>() : request.getRequiredSkills());
        opportunity.setDeadline(request.getDeadline());
        opportunity.setApplicationUrl(request.getApplicationUrl());
        opportunity.setStatus(request.getStatus() == null ? OpportunityStatus.PUBLISHED : request.getStatus());
    }

    private Opportunity findOpportunity(Long id) {
        return opportunityRepository.findById(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Opportunity not found"));
    }

    private void requireOwnerOrAdmin(Opportunity opportunity) {
        User user = securityUtils.currentUser();
        if (user.getRole() == Role.ADMIN) return;
        if (user.getRole() == Role.PROVIDER && user.getId().equals(opportunity.getProvider().getId())) return;
        throw new AppException(HttpStatus.FORBIDDEN, "You are not allowed to modify this opportunity");
    }
}
