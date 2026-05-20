# Database Design (데이터베이스 설계)

본 프로젝트는 현재 카드를 `localStorage`에 저장하고 있으나, Supabase Auth가 도입됨에 따라 사용자 관리 및 향후 클라우드 DB 이전을 위한 논리적 ERD(Entity-Relationship Diagram)를 설계합니다.

```mermaid
erDiagram
    USERS {
        uuid id PK "Supabase auth.users ID"
        string email "사용자 이메일"
        string provider "인증 제공자 (google, github)"
        datetime created_at "가입 일자"
    }

    BOARD {
        int id PK "보드 고유 ID"
        uuid user_id FK "소유자 ID (USERS.id)"
        string title "보드 이름"
        datetime created_at "생성 일자"
    }

    COLUMN {
        int id PK "컬럼 고유 ID"
        int board_id FK "소속 보드 ID"
        string title "컬럼 이름 (To-Do, In-Progress, Done)"
        int position "컬럼 순서"
    }

    TASK {
        int id PK "작업 고유 ID"
        int column_id FK "소속 컬럼 ID"
        string content "작업 내용 (텍스트)"
        int position "컬럼 내 작업 순서"
        datetime created_at "생성 일자"
        datetime updated_at "수정 일자"
    }

    USERS ||--o{ BOARD : "소유한다"
    BOARD ||--o{ COLUMN : "포함한다"
    COLUMN ||--o{ TASK : "포함한다"
```

## 엔티티 설명
1. **USERS**: Supabase에서 자동으로 관리하는 `auth.users` 테이블과 매핑되는 개념입니다. 인증된 사용자 정보를 담고 있습니다.
2. **BOARD**: 특정 사용자가 소유하는 최상위 프로젝트/워크스페이스 단위입니다.
3. **COLUMN**: 보드 내의 상태(Status)를 나타냅니다.
4. **TASK**: 실제 칸반 보드에서 움직이는 각각의 카드(작업)입니다.
