# 👥 EduConnect Team Collaboration Guide

Hướng dẫn chi tiết phân chia công việc và cách làm việc nhóm cho dự án EduConnect API.

---

## 📋 Cấu Trúc Nhóm (5 Người)

### 1. Backend Developer 1 - Authentication & Security
**Người phụ trách:** TBD  
**Deadline:** Week 1-2  

**Công việc chính:**
- ✅ Xây dựng JWT Authentication Service (`JwtService`)
- ✅ Implement Spring Security Config
- ✅ Custom UserDetails & UserDetailsService
- ✅ Global Exception Handler
- ✅ Implement Authorization filters
- ✅ Write unit tests cho security layer

**Files chính:**
- `security/JwtService.java`
- `security/JwtAuthenticationFilter.java`
- `security/CustomUserDetails.java`
- `security/CustomUserDetailsService.java`
- `config/SecurityConfig.java`
- `exception/GlobalExceptionHandler.java`

**Deliverables:**
- [ ] JWT token generation & validation
- [ ] Role-based access control (STUDENT, PROVIDER, ADMIN)
- [ ] Unit tests > 80% coverage
- [ ] Swagger documentation

**PR Format:**
```
Title: [feature] JWT Authentication & Security Config
Body:
- Implement JwtService with JJWT library
- Add Spring Security config with stateless session
- Add JwtAuthenticationFilter
- Add unit tests for security layer
```

---

### 2. Backend Developer 2 - Features & APIs
**Người phụ trách:** TBD  
**Deadline:** Week 2-3  

**Công việc chính:**
- ✅ Implement OpportunityService & Controller
- ✅ Search/Filter logic (keyword, type, major, deadline)
- ✅ StudentProfileService & Controller
- ✅ BookmarkService & Controller
- ✅ ApplicationService & Controller
- ✅ Entity mappers (EduMapper)
- ✅ Write integration tests

**Files chính:**
- `service/OpportunityService.java` + impl
- `service/StudentProfileService.java` + impl
- `service/BookmarkService.java` + impl
- `service/ApplicationService.java` + impl
- `controller/OpportunityController.java`
- `controller/StudentProfileController.java`
- `controller/BookmarkController.java`
- `controller/ApplicationController.java`
- `mapper/EduMapper.java`
- `dto/request/` và `dto/response/`

**Deliverables:**
- [ ] All CRUD operations for opportunities
- [ ] Search/filter with SQL query optimization
- [ ] Student profile management
- [ ] Bookmark functionality
- [ ] Application workflow (PENDING → REVIEWED → ACCEPTED/REJECTED)
- [ ] Integration tests > 70% coverage

**PR Format:**
```
Title: [feature] Opportunity Management APIs

Body:
- Add OpportunityService with search/filter
- Add StudentProfileService CRUD
- Add BookmarkService and ApplicationService
- Add DTOs and mappers
- Add integration tests
```

---

### 3. Database Designer
**Người phụ trách:** TBD  
**Deadline:** Week 1  

**Công việc chính:**
- ✅ Design database schema (normalize & optimize)
- ✅ Create/verify ERD
- ✅ Write SQL migration scripts
- ✅ Add indexes for performance
- ✅ Create seed data script
- ✅ Documentation

**Files chính:**
- `src/main/resources/schema.sql`
- `docs/ERD.md`
- Database migration (if using Flyway/Liquibase)
- Seed data script

**Deliverables:**
- [ ] Normalized schema (3NF or higher)
- [ ] ERD diagram (Mermaid or Lucidchart)
- [ ] SQL migration scripts
- [ ] Performance indexes identified
- [ ] Sample data (50-100 records)

**PR Format:**
```
Title: [chore] Database Schema & Migration Scripts

Body:
- Design 6 tables: users, student_profiles, opportunities, applications, bookmarks, skills
- Create ERD diagram
- Add SQL init script with constraints & indexes
- Create seed data script
- Add DB documentation
```

---

### 4. DevOps/Cloud Engineer
**Người phụ trách:** TBD  
**Deadline:** Week 2-3  

**Công việc chính:**
- ✅ Optimize Dockerfile (multi-stage build)
- ✅ Create docker-compose.yml
- ✅ Environment variable management
- ✅ Build CI/CD pipeline (GitHub Actions)
- ✅ Push image to Docker Hub
- ✅ AWS deployment guide (EC2 + RDS setup)
- ✅ Documentation & troubleshooting

**Files chính:**
- `Dockerfile` (multi-stage)
- `docker-compose.yml`
- `.env.example`
- `.github/workflows/build-and-push.yml` (CI/CD)
- `docs/AWS_FREE_TIER_DEPLOY.md`

**Deliverables:**
- [ ] Optimized Dockerfile (< 500MB image)
- [ ] docker-compose with MySQL service
- [ ] GitHub Actions workflow for auto build & push
- [ ] Docker Hub image published
- [ ] AWS RDS + EC2 setup guide
- [ ] Troubleshooting documentation

**PR Format:**
```
Title: [chore] Docker & CI/CD Pipeline Setup

Body:
- Add multi-stage Dockerfile for Spring Boot
- Add docker-compose with MySQL 8.0
- Setup GitHub Actions for auto build & push
- Document AWS Free Tier deployment steps
- Add environment configuration guide
```

---

### 5. Tester & Documentation Writer
**Người phụ trách:** TBD  
**Deadline:** Week 3  

**Công việc chính:**
- ✅ Create Postman collection
- ✅ Write comprehensive API test cases
- ✅ Verify Swagger documentation
- ✅ Create deployment guides
- ✅ Write quickstart guide
- ✅ Create demo script (curl/postman)
- ✅ Performance & security testing

**Files chính:**
- `docs/EduConnect.postman_collection.json`
- `docs/API_TESTING.md`
- `docs/QUICKSTART.md`
- `docs/AWS_FREE_TIER_DEPLOY.md`
- `README.md` (finalize)
- Test report

**Deliverables:**
- [ ] Postman collection with all endpoints
- [ ] Test cases per endpoint
- [ ] cURL examples
- [ ] Deployment step-by-step guide
- [ ] Security checklist
- [ ] Performance test results (response time, throughput)

**PR Format:**
```
Title: [docs] API Testing Guide & Documentation

Body:
- Add Postman collection with 30+ requests
- Add comprehensive API testing guide
- Add AWS deployment troubleshooting
- Add quick start guide for new developers
- Add performance & security checklist
```

---

## 🔄 Development Workflow

### Git Branch Convention

```bash
# Feature
git checkout -b feature/auth-jwt
git checkout -b feature/opportunity-search

# Bug fix
git checkout -b fix/null-pointer-bookmark

# Documentation
git checkout -b docs/aws-deployment-guide

# Chore (dependencies, config)
git checkout -b chore/update-maven-deps
```

### Commit Message Convention

```bash
# Feature
git commit -m "feat: add JWT authentication"
git commit -m "feat: implement opportunity search with filters"

# Fix
git commit -m "fix: null pointer in BookmarkService"
git commit -m "fix: incorrect role check in OpportunityController"

# Documentation
git commit -m "docs: add AWS deployment guide"
git commit -m "docs: add API testing examples"

# Chore
git commit -m "chore: update pom.xml dependencies"
git commit -m "chore: add .gitignore rules"

# Test
git commit -m "test: add unit tests for JwtService"
git commit -m "test: add integration tests for OpportunityController"
```

### Pull Request (PR) Process

1. **Create branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes:**
   - Code according to style guide
   - Add/update tests
   - Add/update documentation

3. **Push to GitHub:**
   ```bash
   git push origin feature/your-feature-name
   ```

4. **Create PR:**
   - Title: `[feature] Brief description`
   - Description: What changed, why, and how to test
   - Screenshots (if UI changes)
   - Link to issues

5. **Code Review:**
   - At least 1 approval required
   - CI build must pass
   - All tests green
   - No conflicts

6. **Merge:**
   - Use "Squash and merge" for clean history
   - Delete branch after merge

### Example PR Template

```markdown
## Description
Brief description of what this PR does.

## Related Issue
Fixes #123 (if applicable)

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
- [ ] Unit tests added
- [ ] Integration tests added
- [ ] Manual testing done

## Screenshots/Logs
(If applicable)

## Checklist
- [ ] Code follows project style
- [ ] Self-review done
- [ ] Documentation updated
- [ ] No breaking changes
```

---

## 📅 Weekly Sync & Milestones

### Week 1 - Foundation
**Goal:** Core infrastructure ready
- [ ] Database schema finalized
- [ ] Security layer implemented
- [ ] Docker setup done
- [ ] API skeleton created

**Sync:** Monday 10 AM (30 min)
- Blockers discussion
- Next day priorities

### Week 2 - Core Features
**Goal:** Major features implemented
- [ ] Auth fully working
- [ ] Opportunity CRUD done
- [ ] Search/filter working
- [ ] CI/CD pipeline running

**Sync:** Wednesday 3 PM (30 min)
- Feature integration check
- Testing coordination

### Week 3 - Polish & Deploy
**Goal:** Ready for demo
- [ ] All APIs working
- [ ] Documentation complete
- [ ] AWS deployment tested
- [ ] Demo script ready

**Sync:** Friday 4 PM (45 min)
- Final review
- Demo preparation
- Deployment readiness

---

## 🎯 Code Quality Standards

### Style Guide

- **Naming:** camelCase for variables/methods, PascalCase for classes
- **Line length:** Max 120 characters
- **Indentation:** 4 spaces
- **Comments:** Meaningful, English only
- **Javadoc:** For public classes & methods

### Testing Requirements

- Unit tests: > 70% coverage
- Integration tests: > 50% coverage
- Test naming: `test<MethodName><Scenario><Expected>`

Example:
```java
@Test
public void testRegisterWithValidEmail_ShouldReturnUserResponse() { }

@Test
public void testSearchOpportunities_WithKeywordFilter_ShouldReturnMatches() { }
```

### Code Review Checklist

- [ ] Code follows style guide
- [ ] No hardcoded values
- [ ] No SQL injection risks
- [ ] Proper error handling
- [ ] No N+1 queries
- [ ] Tests > 70% coverage
- [ ] Documentation updated
- [ ] No performance issues

---

## 🚀 Deployment Checklist

Before final deployment:

- [ ] All tests passing
- [ ] Code reviewed & approved
- [ ] Environment variables documented
- [ ] Docker image built & tested locally
- [ ] Database migration verified
- [ ] AWS security groups configured
- [ ] Monitoring/logging setup
- [ ] Backup strategy defined
- [ ] Disaster recovery plan
- [ ] Demo script tested

---

## 📚 Resources & Documentation

- **Spring Boot Guide:** https://spring.io/projects/spring-boot
- **JWT (JJWT):** https://github.com/jwtk/jjwt
- **Docker:** https://docs.docker.com/
- **AWS Free Tier:** https://aws.amazon.com/free/
- **Postman:** https://www.postman.com/
- **Swagger/OpenAPI:** https://swagger.io/

---

## ❓ FAQ

**Q: Tôi bị stuck, phải làm gì?**  
A: Message team chat ngay, hoặc mention trong GitHub issue.

**Q: Deadline bị delay được không?**  
A: Notify team leader ASAP. Hỗ trợ từ team members khác.

**Q: Muốn refactor code sau khi PR merged?**  
A: Tạo issue mới và plan trong sprint tiếp theo.

**Q: Có conflict khi merge?**  
A: Resolve locally, test, push lại. Request review nếu không chắc.

---

## 📞 Contact & Escalation

- **Team Lead:** TBD
- **Slack Channel:** #educonnect-dev
- **Repo:** GitHub
- **Issues:** GitHub Issues
- **Weekly Sync:** Calendar invite

---

**Happy coding! Let's build something amazing together! 🚀**
