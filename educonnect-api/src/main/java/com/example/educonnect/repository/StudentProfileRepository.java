package com.example.educonnect.repository;

import com.example.educonnect.entity.StudentProfile;
import com.example.educonnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    Optional<StudentProfile> findByUser(User user);
}
