# TASKS (작업 목록)

본 프로젝트(칸반 보드 구현)를 완성하기 위해 진행된/진행될 작업 목록입니다.

## 1. 계획 단계 (Planning)
- [x] 칸반 보드 요구사항 분석 및 `PLAN.md` 작성
- [x] 필요 문서 구조 정의 (PRD, TRD, 등)
- [x] **Supabase Auth 도입을 위한 설계 문서(PRD, TRD, ERD 등) 전체 업데이트**

## 2. 프론트엔드 UI/UX 구현 (UI Implementation)
- [x] `index.html` 생성 및 To-Do, In-Progress, Done 3개의 컬럼 레이아웃 마크업 추가
- [x] 임시 더미 데이터(Task 1~4) 카드 마크업 추가
- [x] `style.css` 작성 (Flexbox를 활용한 보드 레이아웃 구성)
- [x] 드래그 앤 드롭을 위한 시각적 피드백 CSS 클래스 (`.dragging`, `.drag-over`) 추가 및 마우스 커서 스타일 적용
- [x] 카드 상단 추가 폼 및 카드별 수정/삭제 버튼 UI 추가
- [ ] **로그인 화면(모달) 레이아웃 및 Google/GitHub 로그인 버튼 HTML/CSS 구현**

## 3. 프론트엔드 로직 구현 (Logic Implementation)
- [x] `script.js` 생성
- [x] DOM 요소 선택 및 이벤트 리스너 바인딩 (`DOMContentLoaded`)
- [x] 카드 드래그 이벤트 (`dragstart`, `dragend`) 로직 구현
- [x] 컬럼 드롭 이벤트 (`dragover`, `dragleave`, `drop`) 로직 구현
- [x] 드롭 시 카드를 새로운 컬럼의 자식 요소로 이동(`appendChild`)하는 로직 구현
- [x] 카드 추가, 수정, 삭제 기능 구현 (CRUD)
- [x] `localStorage`를 이용한 데이터 영속성 기능
- [ ] **Supabase SDK 연동 및 세션(Session) 기반 화면 렌더링 제어**
- [ ] **Google 및 GitHub OAuth 로그인 이벤트 연결 (`signInWithOAuth`)**
- [ ] **로그아웃 기능 구현**

## 4. 향후 개선 사항 (Future Enhancements / Backlog)
- [ ] 데스크탑 외에 모바일 터치 환경을 위한 Touch Event 지원 (또는 외부 라이브러리 연동)
- [ ] 로컬 스토리지 데이터를 Supabase PostgreSQL로 마이그레이션 (DB 연동)
