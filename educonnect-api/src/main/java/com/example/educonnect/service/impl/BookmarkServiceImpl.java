package com.example.educonnect.service.impl;

import com.example.educonnect.dto.response.OpportunityResponse;
import com.example.educonnect.entity.Bookmark;
import com.example.educonnect.entity.Opportunity;
import com.example.educonnect.entity.User;
import com.example.educonnect.enums.Role;
import com.example.educonnect.exception.AppException;
import com.example.educonnect.mapper.EduMapper;
import com.example.educonnect.repository.BookmarkRepository;
import com.example.educonnect.repository.OpportunityRepository;
import com.example.educonnect.service.BookmarkService;
import com.example.educonnect.util.SecurityUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BookmarkServiceImpl implements BookmarkService {
    private final BookmarkRepository bookmarkRepository;
    private final OpportunityRepository opportunityRepository;
    private final SecurityUtils securityUtils;
    private final EduMapper mapper;

    @Override
    public void bookmark(Long opportunityId) {
        User student = requireStudent();
        Opportunity opportunity = findOpportunity(opportunityId);
        if (bookmarkRepository.existsByStudentAndOpportunity(student, opportunity)) return;
        bookmarkRepository.save(Bookmark.builder().student(student).opportunity(opportunity).build());
    }

    @Override
    public void unbookmark(Long opportunityId) {
        User student = requireStudent();
        Opportunity opportunity = findOpportunity(opportunityId);
        bookmarkRepository.findByStudentAndOpportunity(student, opportunity).ifPresent(bookmarkRepository::delete);
    }

    @Override
    @Transactional(readOnly = true)
    public List<OpportunityResponse> getMyBookmarks() {
        User student = requireStudent();
        return bookmarkRepository.findByStudent(student).stream()
                .map(Bookmark::getOpportunity)
                .map(mapper::toOpportunityResponse)
                .toList();
    }

    private User requireStudent() {
        User user = securityUtils.currentUser();
        if (user.getRole() != Role.STUDENT) throw new AppException(HttpStatus.FORBIDDEN, "Only STUDENT can bookmark");
        return user;
    }

    private Opportunity findOpportunity(Long id) {
        return opportunityRepository.findById(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Opportunity not found"));
    }
}
