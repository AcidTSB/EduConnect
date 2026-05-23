package com.example.educonnect.repository;

import com.example.educonnect.entity.Opportunity;
import com.example.educonnect.entity.User;
import com.example.educonnect.enums.OpportunityStatus;
import com.example.educonnect.enums.OpportunityType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface OpportunityRepository extends JpaRepository<Opportunity, Long>, JpaSpecificationExecutor<Opportunity> {
    List<Opportunity> findByProvider(User provider);
    List<Opportunity> findByStatus(OpportunityStatus status);
}
