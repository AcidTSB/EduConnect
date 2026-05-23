package com.example.educonnect.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Entity
@Table(name = "student_profiles")
public class StudentProfile extends BaseEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(nullable = false, length = 120)
    private String fullName;

    @Column(length = 150)
    private String university;

    @Column(length = 120)
    private String major;

    private Integer graduationYear;

    @Column(precision = 3, scale = 2)
    private BigDecimal gpa;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "student_skills", joinColumns = @JoinColumn(name = "student_profile_id"))
    @Column(name = "skill", length = 80)
    @Builder.Default
    private Set<String> skills = new HashSet<>();

    @Column(columnDefinition = "TEXT")
    private String bio;
}
