# TRD (기술 요구사항 정의서)

## 1. 기술 스택 (Tech Stack)
- **Markup**: HTML5
- **Style**: CSS3 (Vanilla CSS, Flexbox 레이아웃 중심)
- **Logic**: Vanilla JavaScript (ES6+)
- **BaaS (Backend as a Service)**: Supabase (Authentication: Google, GitHub)

## 2. 시스템 아키텍처
본 프로젝트는 별도의 커스텀 백엔드 서버나 빌드 시스템 없이 브라우저에서 독립적으로 동작하는 프론트엔드 정적 파일(Static Files) 형태로 구성됩니다. 데이터베이스 및 인증 관리는 Supabase 클라우드를 활용합니다.
- `index.html`: DOM 구조, 스크립트/스타일 로드 및 Supabase CDN 로드
- `style.css`: UI 디자인, 로그인 모달, 애니메이션/상태 변화 처리
- `script.js`: DOM 조작, Drag and Drop API, LocalStorage 로직, 그리고 **Supabase 인증 세션 제어**

## 3. 상세 기술 구현 명세

### 3.1. 인증 (Supabase Auth)
- `@supabase/supabase-js` 라이브러리를 CDN(`https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm`) 방식을 통해 Import합니다.
- `supabase.auth.getSession()` 및 `onAuthStateChange()`를 사용하여 사용자의 세션 상태를 확인합니다.
- **로그인 분기 라우팅**:
  - 세션이 **없을 경우**: 보드 UI(`<div class="board">`, 상단 헤더 등)를 `display: none`으로 숨기고 로그인 모달(`<div class="login-container">`)을 표시합니다.
  - 세션이 **있을 경우**: 로그인 모달을 숨기고 보드 UI를 렌더링합니다.
- **OAuth 연동**: `supabase.auth.signInWithOAuth({ provider: 'google' | 'github' })` 메서드를 호출하여 인증을 수행합니다.

### 3.2. HTML 구조
- 전체 보드를 감싸는 `.board` 컨테이너.
- 인증 전 보여질 `.login-container` 컨테이너 (Google, GitHub 로그인 버튼 포함).
- 각 상태를 나타내는 `.column` 요소 (To-Do, In-Progress, Done).
- 드래그 가능한 속성(`draggable="true"`)이 부여된 `.card` 요소 (수정/삭제 버튼 포함).

### 3.3. CSS 스타일링
- **Flexbox 레이아웃**: 가로 방향으로 컬럼 배치 (`display: flex`, `gap: 20px`).
- **로그인 뷰**: 화면 중앙에 위치하는 모달 스타일 레이아웃.
- **상태 선택자**: `.card.dragging`, `.task-list.drag-over` 등을 이용한 시각적 피드백.

### 3.4. JavaScript 로직 (HTML5 Drag & Drop API)
- **Drag Source (카드)** & **Drop Target (컬럼의 task-list)**: 기존과 동일하게 `dragstart`, `dragover`, `drop`, `dragend` 이벤트를 활용하여 위치 이동 관리.
- **데이터 저장**: 현재 데이터는 `localStorage`에 유지하며, 로그인한 사용자의 환경에서만 해당 로컬 스토리지에 접근/수정하도록 격리합니다.

## 4. 확장성 및 향후 고려사항
- 현재 Task 데이터는 `localStorage`에 저장되고 있으나, Supabase Auth가 연동되었으므로 향후 Task 데이터(CRUD) 또한 Supabase Database(PostgreSQL)로 마이그레이션하여 완전한 클라우드 동기화 앱으로 발전시킬 수 있습니다.
