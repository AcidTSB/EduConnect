package com.example.educonnect.entity;

import com.example.educonnect.enums.OpportunityStatus;
import com.example.educonnect.enums.OpportunityType;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.Set;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Entity
@Table(name = "opportunities")
public class Opportunity extends BaseEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "provider_id", nullable = false)
    private User provider;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private OpportunityType type;

    @Column(nullable = false, length = 160)
    private String providerName;

    @Column(length = 160)
    private String location;

    private boolean online;

    @Column(length = 120)
    private String majorRequired;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "opportunity_skills", joinColumns = @JoinColumn(name = "opportunity_id"))
    @Column(name = "skill", length = 80)
    @Builder.Default
    private Set<String> requiredSkills = new HashSet<>();

    private LocalDate deadline;

    @Column(length = 500)
    private String applicationUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private OpportunityStatus status;
}
