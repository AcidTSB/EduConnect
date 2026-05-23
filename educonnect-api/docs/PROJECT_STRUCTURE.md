# 📦 Project Structure & Architecture Guide

Hướng dẫn chi tiết cấu trúc thư mục và vai trò của từng thành phần.

---

## 🏗️ Kiến Trúc Tổng Quan

```
┌─────────────────────────────────────────────────────────┐
│                    HTTP Requests                         │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼────────────┐
        │   @RestControllers      │  ← layer/controller/
        │  • Request binding      │
        │  • Response formatting  │
        │  • Input validation     │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │   @Services             │  ← layer/service/impl/
        │  • Business logic       │
        │  • Authorization checks │
        │  • Data transformation  │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │   @Repository           │  ← layer/repository/
        │  • JPA queries          │
        │  • Database operations  │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │    @Entity              │  ← layer/entity/
        │  • Database tables      │
        │  • Relationships        │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │       MySQL DB          │
        │  @Transactional         │
        └─────────────────────────┘
```

---

## 📁 Folder Structure Hoàn Chỉnh

```
educonnect-api/
│
├── src/
│   ├── main/
│   │   ├── java/com/example/educonnect/
│   │   │   │
│   │   │   ├── EduConnectApiApplication.java    ← Main app entry point
│   │   │   │
│   │   │   ├── config/                          ← Cấu hình toàn cục
│   │   │   │   ├── JpaAuditingConfig.java       ← Auditing (createdAt, updatedAt)
│   │   │   │   └── SecurityConfig.java          ← Spring Security config
│   │   │   │
│   │   │   ├── security/                        ← JWT & Authentication
│   │   │   │   ├── JwtService.java              ← Generate/validate JWT tokens
│   │   │   │   ├── JwtAuthenticationFilter.java ← Extract token from header
│   │   │   │   ├── CustomUserDetails.java       ← User principal
│   │   │   │   ├── CustomUserDetailsService.java← Load user from DB
│   │   │   │   └── (authorization helpers)
│   │   │   │
│   │   │   ├── controller/                      ← HTTP Endpoints
│   │   │   │   ├── AuthController.java          ← POST /register, /login
│   │   │   │   ├── StudentProfileController.java← Student profile CRUD
│   │   │   │   ├── OpportunityController.java   ← Opportunity CRUD & search
│   │   │   │   ├── BookmarkController.java      ← Bookmark operations
│   │   │   │   └── ApplicationController.java   ← Application/ứng tuyển
│   │   │   │
│   │   │   ├── service/                         ← Business logic interfaces
│   │   │   │   ├── AuthService.java             ← Auth interface
│   │   │   │   ├── StudentProfileService.java   ← Profile interface
│   │   │   │   ├── OpportunityService.java      ← Opportunity interface
│   │   │   │   ├── BookmarkService.java         ← Bookmark interface
│   │   │   │   ├── ApplicationService.java      ← Application interface
│   │   │   │   │
│   │   │   │   └── impl/                        ← Implementations
│   │   │   │       ├── AuthServiceImpl.java
│   │   │   │       ├── StudentProfileServiceImpl.java
│   │   │   │       ├── OpportunityServiceImpl.java
│   │   │   │       ├── BookmarkServiceImpl.java
│   │   │   │       └── ApplicationServiceImpl.java
│   │   │   │
│   │   │   ├── repository/                      ← Spring Data JPA
│   │   │   │   ├── UserRepository.java          ← User queries
│   │   │   │   ├── StudentProfileRepository.java
│   │   │   │   ├── OpportunityRepository.java
│   │   │   │   ├── BookmarkRepository.java
│   │   │   │   └── ApplicationRepository.java
│   │   │   │
│   │   │   ├── entity/                          ← JPA @Entity classes
│   │   │   │   ├── BaseEntity.java              ← Abstract base (createdAt, updatedAt)
│   │   │   │   ├── User.java                    ← users table
│   │   │   │   ├── StudentProfile.java          ← student_profiles table
│   │   │   │   ├── Opportunity.java             ← opportunities table
│   │   │   │   ├── Application.java             ← applications table
│   │   │   │   └── Bookmark.java                ← bookmarks table
│   │   │   │
│   │   │   ├── dto/                             ← Data Transfer Objects
│   │   │   │   ├── request/                     ← Input DTOs
│   │   │   │   │   ├── RegisterRequest.java
│   │   │   │   │   ├── LoginRequest.java
│   │   │   │   │   ├── StudentProfileRequest.java
│   │   │   │   │   ├── OpportunityRequest.java
│   │   │   │   │   └── ApplicationStatusRequest.java
│   │   │   │   │
│   │   │   │   └── response/                    ← Output DTOs
│   │   │   │       ├── ApiResponse.java         ← Wrapper response
│   │   │   │       ├── AuthResponse.java        ← {token, userId, role}
│   │   │   │       ├── UserResponse.java
│   │   │   │       ├── StudentProfileResponse.java
│   │   │   │       ├── OpportunityResponse.java
│   │   │   │       └── ApplicationResponse.java
│   │   │   │
│   │   │   ├── mapper/                          ← Entity ↔ DTO conversion
│   │   │   │   └── EduMapper.java               ← Converts entities to DTOs
│   │   │   │
│   │   │   ├── exception/                       ← Error handling
│   │   │   │   ├── AppException.java            ← Custom exception
│   │   │   │   └── GlobalExceptionHandler.java  ← @ControllerAdvice
│   │   │   │
│   │   │   ├── enums/                           ← Constants
│   │   │   │   ├── Role.java                    ← STUDENT, PROVIDER, ADMIN
│   │   │   │   ├── OpportunityType.java         ← SCHOLARSHIP, COURSE, etc
│   │   │   │   ├── ApplicationStatus.java       ← PENDING, REVIEWED, etc
│   │   │   │   └── OpportunityStatus.java       ← OPEN, CLOSED, DRAFT
│   │   │   │
│   │   │   └── util/                            ← Utilities
│   │   │       ├── SecurityUtils.java           ← Get current user
│   │   │       └── (helper utilities)
│   │   │
│   │   └── resources/
│   │       ├── application.yml                  ← Main config (env-driven)
│   │       └── schema.sql                       ← DB schema (optional)
│   │
│   └── test/
│       └── java/com/example/educonnect/         ← Unit & integration tests
│
├── docker-compose.yml                            ← Local Docker stack
├── Dockerfile                                    ← Build Spring Boot image
├── pom.xml                                       ← Maven dependencies
│
├── docs/
│   ├── README.md                                ← Full project docs
│   ├── QUICKSTART.md                            ← Quick start guide
│   ├── API_TESTING.md                           ← API test examples
│   ├── AWS_FREE_TIER_DEPLOY.md                 ← AWS deployment guide
│   ├── SECURITY_CHECKLIST.md                   ← Security checklist
│   ├── COMMIT_MESSAGES.md                      ← Git convention
│   ├── ERD.md                                   ← Database design
│   └── EduConnect.postman_collection.json      ← Postman collection
│
├── TEAM_COLLABORATION.md                        ← Team workflow guide
├── .gitignore                                   ← Git ignore rules
└── (other project files)
```

---

## 🔀 Data Flow Example: Register User

```
1. Client POST /api/v1/auth/register
   ┌──────────────────────────────────────┐
   │ {email, password, role}              │
   └──────────────┬───────────────────────┘
                  │
2.                ▼
   ┌──────────────────────────────────────┐
   │ AuthController.register()            │
   │ - Validate input @Valid @RequestBody │
   │ - Call authService.register()        │
   └──────────────┬───────────────────────┘
                  │
3.                ▼
   ┌──────────────────────────────────────┐
   │ AuthServiceImpl.register()            │
   │ - Check email exists                 │
   │ - Hash password with BCrypt          │
   │ - Create User entity                 │
   │ - Call userRepository.save()         │
   │ - Map to UserResponse DTO            │
   └──────────────┬───────────────────────┘
                  │
4.                ▼
   ┌──────────────────────────────────────┐
   │ UserRepository.save()                │
   │ - Spring Data JPA → INSERT query     │
   │ - @PrePersist triggers createdAt     │
   └──────────────┬───────────────────────┘
                  │
5.                ▼
   ┌──────────────────────────────────────┐
   │ MySQL Database                       │
   │ INSERT INTO users (...) VALUES (...)│
   └──────────────┬───────────────────────┘
                  │
6.                ▼
   ┌──────────────────────────────────────┐
   │ Return UserResponse DTO              │
   │ {id, email, role}                    │
   └──────────────┬───────────────────────┘
                  │
7.                ▼
   ┌──────────────────────────────────────┐
   │ ApiResponse wrapper                  │
   │ {success: true, message, data}       │
   └──────────────┬───────────────────────┘
                  │
8. Client receives Response
   ┌──────────────────────────────────────┐
   │ HTTP 200 OK                          │
   │ {success, message, data}             │
   └──────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
1. Client Login
   POST /api/v1/auth/login
   {email, password}
                ▼
2. AuthController validates input
                ▼
3. AuthService authenticates
   - authenticationManager.authenticate()
   - Load user via CustomUserDetailsService
   - Verify password via BCrypt
                ▼
4. Generate JWT Token
   JwtService.generateToken(userDetails)
   - Create JWT with:
     * subject = email
     * issuedAt = now
     * expiration = now + 24h
     * signature = HMAC-SHA256(secret)
                ▼
5. Return AuthResponse
   {token, tokenType: "Bearer", userId, role}
                ▼
6. Client stores token locally
                ▼
7. Client uses token in subsequent requests
   Authorization: Bearer <token>
                ▼
8. JwtAuthenticationFilter intercepts request
   - Extract token from header
   - Validate token (JwtService.isValid)
   - Load user from token
   - Set SecurityContext
   - Allow request to proceed
```

---

## 📊 Key Classes & Their Roles

| Class | Package | Purpose | Example |
|-------|---------|---------|---------|
| **AuthController** | controller | HTTP endpoint for auth | POST /register, /login |
| **AuthService** | service | Auth business logic | register(), login() |
| **AuthServiceImpl** | service.impl | Implements AuthService | Hash password, generate JWT |
| **User** | entity | JPA entity for users table | @Entity, @Table("users") |
| **UserRepository** | repository | DB queries for users | findByEmail(), save() |
| **JwtService** | security | JWT token management | generateToken(), isValid() |
| **JwtAuthenticationFilter** | security | Extract JWT from request | Intercepts requests |
| **SecurityConfig** | config | Spring Security config | HTTP security, filter chain |
| **UserResponse** | dto.response | Output DTO | {id, email, role} |
| **RegisterRequest** | dto.request | Input DTO | {email, password, role} |
| **GlobalExceptionHandler** | exception | Centralized error handling | @ControllerAdvice |
| **EduMapper** | mapper | Entity→DTO conversion | toUserResponse() |

---

## 🔄 Request Lifecycle

```
1. HTTP Request arrives
   ↓
2. Spring DispatcherServlet receives
   ↓
3. SecurityFilterChain filters
   ├─ CorsFilter (if configured)
   ├─ JwtAuthenticationFilter (JWT validation)
   └─ ...other filters
   ↓
4. Route to @Controller method
   ↓
5. Controller
   ├─ Parse request body → DTO
   ├─ @Valid annotation validates
   ├─ Call service method
   └─ Return response
   ↓
6. Service
   ├─ Security checks (authorization)
   ├─ Business logic
   ├─ Repository calls
   └─ Return result
   ↓
7. Repository (Spring Data JPA)
   ├─ Build SQL query
   ├─ Execute against DB
   └─ Return entities
   ↓
8. Mapper converts Entity → DTO
   ↓
9. GlobalExceptionHandler catches exceptions
   ├─ Validation errors → 400 Bad Request
   ├─ Auth errors → 401/403 Unauthorized/Forbidden
   ├─ Not found → 404
   └─ Errors → 500
   ↓
10. Controller returns ApiResponse wrapper
    ↓
11. Spring Jackson serializes to JSON
    ↓
12. HTTP Response sent to client
```

---

## 💾 Database Schema Mapping

```
users table
├─ id (PK)
├─ email (UK)
├─ password
├─ role (Enum)
├─ created_at
└─ updated_at
    ↑
    │ 1:1
    └─ User.java @Entity
       ├─ @Id Long id
       ├─ @Column String email
       ├─ @Enumerated Role role
       └─ ...

applications table
├─ id (PK)
├─ student_id (FK → users.id)
├─ opportunity_id (FK → opportunities.id)
├─ status (Enum)
└─ created_at
    ↑
    │ N:1
    └─ Application.java @Entity
       ├─ @ManyToOne User student
       ├─ @ManyToOne Opportunity opportunity
       ├─ @Enumerated ApplicationStatus status
       └─ ...
```

---

## 📈 Adding New Feature: Step-by-Step

### Example: Add "Location Filter" to Opportunities

1. **Update Entity**
   ```java
   // Opportunity.java
   private String location;  // Exists, no change needed
   ```

2. **Update Request DTO**
   ```java
   // OpportunityRequest.java (already has location field)
   ```

3. **Update Service Method**
   ```java
   // OpportunityService.java
   List<OpportunityResponse> search(String keyword, OpportunityType type, 
                                    String major, String location, LocalDate deadline);
   ```

4. **Implement in ServiceImpl**
   ```java
   // OpportunityServiceImpl.java
   @Override
   public List<OpportunityResponse> search(..., String location, ...) {
       // Add predicate to Specification
       if (location != null && !location.isBlank()) {
           predicates.add(cb.like(cb.lower(root.get("location")), "%" + location.toLowerCase() + "%"));
       }
   }
   ```

5. **Update Controller**
   ```java
   // OpportunityController.java
   @GetMapping
   public ApiResponse<List<OpportunityResponse>> search(
       @RequestParam(required = false) String location,  // Add this
       ...
   ) {
       return ApiResponse.ok("Success", opportunityService.search(..., location, ...));
   }
   ```

6. **Test**
   ```bash
   GET /api/v1/opportunities?location=Ho Chi Minh
   ```

---

## 🧪 Testing Structure

```
src/test/java/com/example/educonnect/
├── service/
│   ├── AuthServiceImplTest.java        ← Unit tests
│   ├── OpportunityServiceImplTest.java
│   └── ...
├── controller/
│   ├── AuthControllerTest.java         ← Integration tests
│   ├── OpportunityControllerTest.java
│   └── ...
├── repository/
│   ├── UserRepositoryTest.java         ← Repository tests
│   └── ...
└── security/
    └── JwtServiceTest.java             ← Security tests
```

---

## 🎯 Design Patterns Used

| Pattern | Where | Purpose |
|---------|-------|---------|
| **MVC** | Entire app | Separation of concerns |
| **Repository** | Data layer | Abstract DB queries |
| **Service** | Business layer | Centralize logic |
| **Mapper** | DTO layer | Entity ↔ DTO conversion |
| **DTO** | API layer | Protect entities from clients |
| **Singleton** | Beans | Single instances per app |
| **Strategy** | Security | Different auth mechanisms |
| **Factory** | JPA | Create entities |
| **Chain of Responsibility** | Filters | Request filtering pipeline |

---

**This architecture is simple, maintainable, and scalable! 🚀**
