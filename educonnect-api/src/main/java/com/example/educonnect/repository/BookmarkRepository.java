package com.example.educonnect.repository;

import com.example.educonnect.entity.Bookmark;
import com.example.educonnect.entity.Opportunity;
import com.example.educonnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {
    boolean existsByStudentAndOpportunity(User student, Opportunity opportunity);
    Optional<Bookmark> findByStudentAndOpportunity(User student, Opportunity opportunity);
    List<Bookmark> findByStudent(User student);
}
