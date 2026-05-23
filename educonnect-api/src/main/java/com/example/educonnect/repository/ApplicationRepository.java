package com.example.educonnect.repository;

import com.example.educonnect.entity.Application;
import com.example.educonnect.entity.Opportunity;
import com.example.educonnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    boolean existsByStudentAndOpportunity(User student, Opportunity opportunity);
    List<Application> findByStudent(User student);
    List<Application> findByOpportunity(Opportunity opportunity);
}
