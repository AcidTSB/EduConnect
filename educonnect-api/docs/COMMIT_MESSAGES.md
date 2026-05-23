# 📝 Commit Message Guidelines

Hướng dẫn chuẩn viết commit messages cho dự án EduConnect API.

---

## Format Chuẩn

```
<type>: <subject>

<body>

<footer>
```

---

## Type (Bắt buộc)

| Type | Ý Nghĩa |
|------|---------|
| `feat` | Tính năng mới |
| `fix` | Sửa bug |
| `docs` | Thay đổi tài liệu (README, docs/) |
| `style` | Thay đổi format code (không ảnh hưởng logic) |
| `refactor` | Tái cấu trúc code (không fix bug, không thêm feature) |
| `test` | Thêm/sửa test |
| `chore` | Build, dependencies, configs (không ảnh hưởng code) |
| `perf` | Cải thiện performance |

---

## Subject (Bắt buộc)

- **Dùng imperative mood:** "add" chứ không "added" hoặc "adds"
- **Không capitalize chữ cái đầu**
- **Không dùng dấu chấm cuối**
- **Max 50 characters**

**Ví dụ tốt:**
```
feat: add JWT authentication endpoint
fix: null pointer in BookmarkService
docs: add AWS deployment guide
refactor: extract SecurityUtils from AuthService
```

**Ví dụ sai:**
```
Added JWT ✗
FIXED BUG ✗
Docs: Updated README. ✗
```

---

## Body (Tùy chọn nhưng khuyến nghị)

- **Max 72 characters per line**
- **Explain what & why, not how**
- **Blank line trước body**

**Ví dụ:**
```
feat: add pagination for opportunities listing

Users complained about slow page loading when viewing
hundreds of opportunities. Add Spring Data pagination
support to load 20 items per page by default.

Pagination params: page=0, size=20, sort=createdAt,desc
```

---

## Footer (Tùy chọn)

- **Reference issues:** `Fixes #123`, `Closes #456`
- **Breaking changes:** `BREAKING CHANGE: ...`

**Ví dụ:**
```
fix: remove deprecated JWT refresh endpoint

This endpoint was replaced by the new token refresh mechanism.
Clients should migrate to POST /api/v1/auth/refresh

BREAKING CHANGE: POST /api/v1/auth/refresh-token no longer works
```

---

## Các Ví Dụ Hoàn Chỉnh

### ✅ Ví dụ 1: Feature

```
feat: implement opportunity search with filters

Add search endpoint that supports filtering by:
- keyword (title, description, provider name)
- type (SCHOLARSHIP, COURSE, INTERNSHIP, etc)
- major required
- deadline

Uses Specification API for dynamic query building.

Fixes #45
```

### ✅ Ví dụ 2: Bug Fix

```
fix: prevent duplicate applications to same opportunity

Users could apply multiple times to same opportunity
by rapid-clicking submit button. Add unique constraint
on (student_id, opportunity_id) in applications table.

Fixes #78
```

### ✅ Ví dụ 3: Documentation

```
docs: add API testing guide with cURL examples

Provide comprehensive examples for testing each endpoint:
- Authentication flow
- CRUD operations
- Error cases
- Pagination

Helps new developers understand API better.
```

### ✅ Ví dụ 4: Refactor

```
refactor: extract authentication logic to AuthService

Move duplicate auth logic from multiple controllers
into centralized AuthService. Improves maintainability
and reduces code duplication.

No functional changes.
```

### ✅ Ví dụ 5: Test

```
test: add unit tests for OpportunityService

Add 15 new test cases covering:
- Search with various filters
- Invalid input handling
- Authorization checks
- Database interactions

Coverage increased from 45% to 72%.
```

### ✅ Ví dụ 6: Chore

```
chore: update Spring Boot to 3.3.5

Update dependencies:
- Spring Boot 3.3.5
- Spring Security 3.3.5
- JJWT 0.12.6

All tests passing.
```

---

## Git Commands

```bash
# Simple commit
git commit -m "feat: add student profile management"

# Commit with body
git commit -m "feat: add pagination for opportunities

Add page, size, sort parameters to GET /opportunities
endpoint. Default page size is 20 items."

# Amend last commit
git commit --amend --no-edit

# Reword last commit message
git commit --amend -m "fix: corrected typo in error message"

# Check commit log
git log --oneline
git log --pretty=format:"%h %s"
```

---

## PR Naming Convention

```
[type] Brief description

Examples:
[feature] JWT Authentication
[fix] Null pointer in BookmarkService
[docs] AWS Deployment Guide
[refactor] Security Utils
[test] OpportunityService Tests
[chore] Update Dependencies
```

---

## Checklist Trước Khi Commit

- [ ] Code changes logical & clear
- [ ] Related tests added/updated
- [ ] Comments added where needed
- [ ] Documentation updated
- [ ] No debugging code left
- [ ] No passwords/secrets committed
- [ ] Commit message descriptive
- [ ] Follows format guide

---

## Tips & Best Practices

✅ **Commit early, commit often**
```bash
git commit -m "feat: add user entity"
git commit -m "feat: add user repository"
git commit -m "feat: add user service"
# instead of 1 mega-commit
```

✅ **Atomic commits** (một commit = một logical change)
```bash
# Good: Separate concerns
git commit -m "feat: add bookmark endpoint"
git commit -m "test: add BookmarkController tests"

# Bad: Mixed concerns
git commit -m "feat: add bookmark endpoint and update docs"
```

✅ **Reference issues**
```bash
git commit -m "fix: prevent duplicate applications

Users could apply multiple times.
Add database constraint.

Fixes #89"
```

❌ **Avoid vague messages**
```
# ❌ Bad
"fixed stuff"
"update code"
"changes"

# ✅ Good
"fix: prevent concurrent bookmark race condition"
"refactor: simplify OpportunityService logic"
```

---

## Conventional Commits Format

Project này follow **Conventional Commits** standard:
- https://www.conventionalcommits.org/

---

## GitHub Commit Squashing

Khi merge PR, dùng "Squash and merge" để keep history clean:

```bash
# Before: Multiple commits
fix: typo
feat: add feature
fix: another typo

# After squashing:
feat: add feature (squashed)
```

---

## Troubleshooting

### Muốn sửa commit message cũ?

```bash
# Last commit
git commit --amend

# Older commits
git rebase -i HEAD~3  # Last 3 commits
# Change 'pick' to 'reword', save and edit
```

### Muốn undo commit?

```bash
# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Undo specific commit
git revert <commit-hash>
```

---

## Gitignore Reminder

Files không nên commit:
- `.env` (secrets)
- `*.pem` (private keys)
- `.idea/` (IDE configs)
- `target/` (build outputs)
- `node_modules/` (dependencies)
- `*.log` (logs)

---

**Happy committing! 🎉**
