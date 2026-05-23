package com.example.educonnect.config;

import com.example.educonnect.entity.Opportunity;
import com.example.educonnect.entity.StudentProfile;
import com.example.educonnect.entity.User;
import com.example.educonnect.enums.OpportunityStatus;
import com.example.educonnect.enums.OpportunityType;
import com.example.educonnect.enums.Role;
import com.example.educonnect.repository.OpportunityRepository;
import com.example.educonnect.repository.StudentProfileRepository;
import com.example.educonnect.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Set;

/**
 * DataSeeder - Khởi tạo dữ liệu demo cho môi trường development.
 *
 * Chạy khi spring.profiles.active = dev (hoặc không set profile - default).
 * Tạo sẵn các tài khoản demo và dữ liệu mẫu để test nhanh.
 *
 * Demo accounts:
 * - student@edu.local / password123 (STUDENT)
 * - provider@edu.local / password123 (PROVIDER)
 * - admin@edu.local / password123 (ADMIN)
 *
 * Để tắt seeder: đặt spring.profiles.active=prod trong application.yml
 */
@Slf4j
@Configuration
@RequiredArgsConstructor
public class DataSeeder {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final OpportunityRepository opportunityRepository;
    private final PasswordEncoder passwordEncoder;

    @Bean
    @Profile("!prod") // Chỉ chạy khi KHÔNG ở môi trường production
    public CommandLineRunner seedData() {
        return args -> {
            // Kiểm tra xem đã seed chưa (idempotent - chạy nhiều lần không bị lỗi)
            if (userRepository.existsByEmail("student@edu.local")) {
                log.info("📦 DataSeeder: Demo data already exists, skipping...");
                return;
            }

            log.info("📦 DataSeeder: Seeding demo data...");

            // ─────────────────────────────────────────
            // 1. Tạo tài khoản demo
            // ─────────────────────────────────────────
            String encodedPassword = passwordEncoder.encode("password123");

            User student = userRepository.save(User.builder()
                    .email("student@edu.local")
                    .password(encodedPassword)
                    .role(Role.STUDENT)
                    .enabled(true)
                    .build());

            User provider = userRepository.save(User.builder()
                    .email("provider@edu.local")
                    .password(encodedPassword)
                    .role(Role.PROVIDER)
                    .enabled(true)
                    .build());

            userRepository.save(User.builder()
                    .email("admin@edu.local")
                    .password(encodedPassword)
                    .role(Role.ADMIN)
                    .enabled(true)
                    .build());

            log.info("  ✅ Created 3 demo users: student@edu.local, provider@edu.local, admin@edu.local");

            // ─────────────────────────────────────────
            // 2. Tạo hồ sơ sinh viên mẫu
            // ─────────────────────────────────────────
            studentProfileRepository.save(StudentProfile.builder()
                    .user(student)
                    .fullName("Nguyễn Văn An")
                    .university("Đại học Bách Khoa TP.HCM")
                    .major("Computer Science")
                    .graduationYear(2025)
                    .gpa(BigDecimal.valueOf(3.65))
                    .skills(Set.of("Java", "Spring Boot", "MySQL", "Docker"))
                    .bio("Sinh viên năm 4, đam mê backend development và cloud computing.")
                    .build());

            log.info("  ✅ Created student profile for student@edu.local");

            // ─────────────────────────────────────────
            // 3. Tạo các cơ hội học tập mẫu
            // ─────────────────────────────────────────
            opportunityRepository.save(Opportunity.builder()
                    .provider(provider)
                    .title("Học bổng Vingroup Innovation Foundation 2025")
                    .description("""
                            Học bổng toàn phần dành cho sinh viên xuất sắc ngành STEM tại các trường đại học Việt Nam.
                            Hỗ trợ học phí, sinh hoạt phí và cơ hội tham gia nghiên cứu tại Vingroup.
                            Ưu tiên sinh viên có GPA ≥ 3.5 và có kinh nghiệm dự án thực tế.
                            """)
                    .type(OpportunityType.SCHOLARSHIP)
                    .providerName("Vingroup Innovation Foundation")
                    .location("Hà Nội")
                    .online(false)
                    .majorRequired("Computer Science")
                    .requiredSkills(Set.of("Java", "Python", "Machine Learning"))
                    .deadline(LocalDate.of(2025, 12, 31))
                    .applicationUrl("https://scholarship.vingroup.net/apply")
                    .status(OpportunityStatus.PUBLISHED)
                    .build());

            opportunityRepository.save(Opportunity.builder()
                    .provider(provider)
                    .title("AWS Cloud Practitioner Free Course - FUNiX x AWS")
                    .description("""
                            Khóa học miễn phí chuẩn bị cho chứng chỉ AWS Certified Cloud Practitioner.
                            Bao gồm: 40 giờ học online, lab thực hành, và 1 voucher thi chứng chỉ miễn phí.
                            Phù hợp cho sinh viên CNTT muốn bước vào lĩnh vực Cloud Computing.
                            """)
                    .type(OpportunityType.COURSE)
                    .providerName("FUNiX Education x AWS")
                    .location(null)
                    .online(true)
                    .majorRequired("Information Technology")
                    .requiredSkills(Set.of("Linux cơ bản", "Networking cơ bản"))
                    .deadline(LocalDate.of(2025, 9, 30))
                    .applicationUrl("https://funix.edu.vn/aws-free-course")
                    .status(OpportunityStatus.PUBLISHED)
                    .build());

            opportunityRepository.save(Opportunity.builder()
                    .provider(provider)
                    .title("Chương trình trao đổi sinh viên ASEAN Tech Fellowship 2025")
                    .description("""
                            Chương trình trao đổi sinh viên 3 tháng giữa các trường đại học kỹ thuật hàng đầu ASEAN.
                            Địa điểm: NUS Singapore, KMITL Thailand, hoặc ATENEO Philippines.
                            Hỗ trợ chi phí đi lại, ở và học phí toàn phần.
                            """)
                    .type(OpportunityType.EXCHANGE_PROGRAM)
                    .providerName("ASEAN Tech Fellowship")
                    .location("Singapore / Thailand / Philippines")
                    .online(false)
                    .majorRequired("Engineering")
                    .requiredSkills(Set.of("English B2+", "GPA 3.2+"))
                    .deadline(LocalDate.of(2025, 8, 15))
                    .applicationUrl("https://aseanfellowship.edu/apply")
                    .status(OpportunityStatus.PUBLISHED)
                    .build());

            opportunityRepository.save(Opportunity.builder()
                    .provider(provider)
                    .title("Research Internship - AI Lab HUST (Mùa hè 2025)")
                    .description("""
                            Thực tập nghiên cứu tại Phòng thí nghiệm AI, Đại học Bách Khoa Hà Nội.
                            Đề tài: Ứng dụng LLM trong giáo dục và Natural Language Processing.
                            Thời gian: 8 tuần (tháng 6 - tháng 8/2025).
                            Có phụ cấp 3 triệu/tháng và cơ hội đồng tác giả bài báo khoa học.
                            """)
                    .type(OpportunityType.RESEARCH_INTERNSHIP)
                    .providerName("AI Lab - HUST")
                    .location("Hà Nội")
                    .online(false)
                    .majorRequired("Computer Science")
                    .requiredSkills(Set.of("Python", "PyTorch", "NLP", "Machine Learning"))
                    .deadline(LocalDate.of(2025, 5, 31))
                    .applicationUrl("https://ai.hust.edu.vn/internship")
                    .status(OpportunityStatus.PUBLISHED)
                    .build());

            opportunityRepository.save(Opportunity.builder()
                    .provider(provider)
                    .title("FPT Edu Hackathon 2025 - Build for Vietnam")
                    .description("""
                            Cuộc thi lập trình cấp quốc gia dành cho sinh viên đại học toàn quốc.
                            Chủ đề: Ứng dụng AI/ML giải quyết bài toán thực tiễn của Việt Nam.
                            Giải thưởng: Vàng 50tr, Bạc 30tr, Đồng 20tr.
                            Đăng ký theo nhóm 2-4 người.
                            """)
                    .type(OpportunityType.COMPETITION)
                    .providerName("FPT Education")
                    .location("Toàn quốc (Online vòng loại, Hà Nội vòng chung kết)")
                    .online(true)
                    .majorRequired(null)
                    .requiredSkills(Set.of("Programming", "AI/ML", "Problem Solving"))
                    .deadline(LocalDate.of(2025, 10, 15))
                    .applicationUrl("https://hackathon.fpt.edu.vn/2025")
                    .status(OpportunityStatus.PUBLISHED)
                    .build());

            log.info("  ✅ Created 5 sample opportunities");
            log.info("📦 DataSeeder: Done! 🎉");
            log.info("   ────────────────────────────────────────");
            log.info("   Demo accounts (password: password123):");
            log.info("   📧 student@edu.local  → role: STUDENT");
            log.info("   📧 provider@edu.local → role: PROVIDER");
            log.info("   📧 admin@edu.local    → role: ADMIN");
            log.info("   ────────────────────────────────────────");
            log.info("   API Docs: http://localhost:8080/swagger-ui.html");
        };
    }
}
