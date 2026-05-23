# EduConnect API Contract Review

| Feature | Method | Endpoint | Request Payload | Response Shape | Frontend Service | Status |
|---|---|---|---|---|---|---|
| Auth register | POST | `/api/v1/auth/register` | `{ email, password, role }` | `ApiResponse<UserResponse>` → `data: { id, email, role }` | `authService.register` | OK |
| Auth login | POST | `/api/v1/auth/login` | `{ email, password }` | `ApiResponse<AuthResponse>` → `data: { token, tokenType, userId, email, role }` | `authService.login` | Need frontend mapping |
| Auth current user | GET | `/api/v1/auth/me` | None | `ApiResponse<UserResponse>` → `data: { id, email, role, fullName, name, createdAt, status }` | `authService.getCurrentUser` | OK |
| Student profile fetch | GET | `/api/v1/students/me` | None | `ApiResponse<StudentProfileResponse>` → `{ id, fullName, email, university, major, graduationYear, gpa, skills, bio }` | `studentService.getMyProfile` | OK |
| Student profile create | POST | `/api/v1/students/me` | `{ fullName, university, major, graduationYear, gpa, skills, bio }` | `ApiResponse<StudentProfileResponse>` | `studentService.createMyProfile` | OK |
| Student profile update | PUT | `/api/v1/students/me` | `{ fullName, university, major, graduationYear, gpa, skills, bio }` | `ApiResponse<StudentProfileResponse>` | `studentService.updateMyProfile` | OK |
| Opportunity list/search | GET | `/api/v1/opportunities` | Query: `keyword`, `type`, `major`, `deadlineBefore` | `ApiResponse<List<OpportunityResponse>>` → `{ id, providerId, title, description, type, providerName, location, online, majorRequired, requiredSkills, deadline, applicationUrl, status, applicationsCount, createdAt, updatedAt }` | `opportunityService.getOpportunities` | OK |
| Opportunity detail | GET | `/api/v1/opportunities/{id}` | None | Same as list item shape | `opportunityService.getOpportunityById` | OK |
| Opportunity create | POST | `/api/v1/opportunities` | `{ title, description, type, providerName, location, online, majorRequired, requiredSkills, deadline, applicationUrl, status }` | Same as detail shape | `opportunityService.createOpportunity` | OK |
| Opportunity update | PUT | `/api/v1/opportunities/{id}` | Same as create | Same as detail shape | `opportunityService.updateOpportunity` | OK |
| Opportunity delete | DELETE | `/api/v1/opportunities/{id}` | None | `ApiResponse<Void>` | `opportunityService.deleteOpportunity` | OK |
| Bookmark add | POST | `/api/v1/opportunities/{id}/bookmark` | None | `ApiResponse<Void>` | `bookmarkService.bookmarkOpportunity` | OK |
| Bookmark remove | DELETE | `/api/v1/opportunities/{id}/bookmark` | None | `ApiResponse<Void>` | `bookmarkService.unbookmarkOpportunity` | OK |
| Bookmark list | GET | `/api/v1/bookmarks/me` | None | `ApiResponse<List<OpportunityResponse>>` → same opportunity shape | `bookmarkService.listMyBookmarks` | OK |
| Apply opportunity | POST | `/api/v1/opportunities/{id}/apply` | None | `ApiResponse<ApplicationResponse>` → `{ id, studentId, opportunityId, opportunityTitle, opportunityType, providerName, studentName, studentEmail, major, gpa, skills, status, createdAt }` | `applicationService.applyToOpportunity` | OK |
| My applications | GET | `/api/v1/applications/me` | None | Same enriched application shape | `applicationService.listMyApplications` | OK |
| Opportunity applications | GET | `/api/v1/opportunities/{id}/applications` | None | Same enriched application shape | `applicationService.listOpportunityApplications` | OK |
| Update application status | PATCH | `/api/v1/applications/{id}/status` | `{ status }` | Same enriched application shape | `applicationService.updateApplicationStatus` | OK |
| Admin users | GET | `/api/v1/admin/users` | None | `ApiResponse<List<UserResponse>>` → `name`, `status`, `createdAt` preserved for UI | `adminService.listAdminUsers` | OK |
| Admin opportunities | GET | `/api/v1/admin/opportunities` | None | Same opportunity shape with `applicationsCount` | `adminService.listAdminOpportunities` | OK |
| Admin applications | GET | `/api/v1/admin/applications` | None | Same enriched application shape | `adminService.listAdminApplications` | OK |

## Mismatches

- Auth login returns a flat `AuthResponse` with `token`, while the frontend now expects an `accessToken` session object. The service layer maps this.
- `Role` is uppercase in backend, while the router uses normalized role strings internally. The frontend now normalizes both `ROLE_STUDENT` and `STUDENT`.
- `OpportunityResponse` now includes `applicationsCount`, and the frontend maps the backend enum fields into the UI shape.
- `ApplicationResponse` now includes `studentName`, `studentEmail`, `major`, `gpa`, `skills`, `opportunityType`, and `providerName` for provider/admin tables.
- Admin list endpoints now exist, and the frontend keeps the UI contract stable by preserving `name`, `status`, and `createdAt`.
- No CORS config was present before this review. Spring Security now allows `http://localhost:5173`.
- Lazy-loading issues on profile/bookmark/application flows were fixed in the service transaction boundary, so entity graphs are read while the session is still open.

## Smoke test note

- Reusable smoke script: [`scripts/smoke-test.ps1`](../scripts/smoke-test.ps1)
- It exercises student, provider, and admin flows end-to-end and prints a pass/fail summary.