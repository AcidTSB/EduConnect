# ERD EduConnect API

```mermaid
erDiagram
    USERS ||--o| STUDENT_PROFILES : owns
    USERS ||--o{ OPPORTUNITIES : posts
    USERS ||--o{ APPLICATIONS : submits
    USERS ||--o{ BOOKMARKS : saves
    OPPORTUNITIES ||--o{ APPLICATIONS : receives
    OPPORTUNITIES ||--o{ BOOKMARKS : bookmarked
    STUDENT_PROFILES ||--o{ STUDENT_SKILLS : has
    OPPORTUNITIES ||--o{ OPPORTUNITY_SKILLS : requires

    USERS {
      bigint id PK
      varchar email UK
      varchar password
      enum role
      boolean enabled
      datetime created_at
      datetime updated_at
    }
    STUDENT_PROFILES {
      bigint id PK
      bigint user_id FK
      varchar full_name
      varchar university
      varchar major
      int graduation_year
      decimal gpa
      text bio
    }
    OPPORTUNITIES {
      bigint id PK
      bigint provider_id FK
      varchar title
      text description
      enum type
      varchar provider_name
      varchar location
      boolean online
      varchar major_required
      date deadline
      varchar application_url
      enum status
    }
    APPLICATIONS {
      bigint id PK
      bigint student_id FK
      bigint opportunity_id FK
      enum status
    }
    BOOKMARKS {
      bigint id PK
      bigint student_id FK
      bigint opportunity_id FK
    }
```
