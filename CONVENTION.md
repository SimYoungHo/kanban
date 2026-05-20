# Coding Convention & Collaboration Guide (코딩 컨벤션 및 협업 가이드)

본 가이드는 칸반 보드 프로젝트의 일관된 코드 품질을 유지하고 원활한 협업을 위해 작성되었습니다.

## 1. HTML Convention
- 시맨틱 태그를 최대한 활용합니다.
- 클래스명은 소문자와 하이픈(`-`)을 사용하는 케밥 케이스(Kebab-case)를 원칙으로 합니다. (예: `task-list`, `drag-over`)
- 들여쓰기는 스페이스 4칸을 사용합니다.
- `id` 속성은 JavaScript에서 특정 요소를 식별하거나 연결할 때만 최소한으로 사용하며, 스타일링은 클래스로 지정합니다.

## 2. CSS Convention
- 선택자는 가능한 한 클래스(class)를 기반으로 작성하여 명시도를 낮게 유지합니다.
- 복잡한 하위 선택자 사용을 지양하고 직관적인 클래스 구조를 설계합니다.
- 속성 선언 순서는 레이아웃(display, position) -> 박스 모델(width, padding, margin) -> 타이포그래피(font) -> 시각적 효과(background, color, border) 순을 권장합니다.

## 3. JavaScript Convention
- ES6+ 문법(`const`, `let`, Arrow Function, Destructuring 등)을 기본으로 사용합니다.
- `var` 사용은 엄격히 금지합니다.
- 변수 및 함수명은 카멜 케이스(CamelCase)를 사용합니다. (예: `draggedCard`, `taskLists`)
- 전역 변수 오염을 막기 위해 실행 코드는 `document.addEventListener('DOMContentLoaded', () => { ... })` 또는 IIFE 내부에 작성합니다.
- 들여쓰기는 스페이스 4칸을 사용합니다.

## 4. 보안 및 환경 변수 (Security)
- **중요**: Supabase의 `Anon Key`는 퍼블릭에 노출되어도 비교적 안전한 키(RLS 정책으로 보호됨)이지만, `Service Role Key`와 같은 절대 권한 키는 프론트엔드 코드(`script.js`)에 하드코딩하거나 깃허브에 커밋(commit)해서는 **절대 안 됩니다.**
- 순수 프론트엔드(바닐라 JS) 프로젝트 특성상 환경 변수(`.env`) 래핑이 어려우므로, `Anon Key`만 하드코딩하여 사용하되 반드시 Supabase 대시보드에서 도메인 URL 제한 등 보안 설정을 적용해야 합니다.

## 5. Git Collaboration Guide (협업 가이드)
- **Commit Message Convention**:
  - `feat`: 새로운 기능 추가
  - `fix`: 버그 수정
  - `docs`: 문서 수정 (PRD, README 등)
  - `style`: 코드 포맷팅, 세미콜론 누락, 코드 변경이 없는 경우
  - `refactor`: 코드 리팩토링
  - `test`: 테스트 코드, 리팩토링 테스트 코드 추가
  - `chore`: 빌드 업무 수정, 패키지 매니저 수정
  - 예시: `feat: Supabase Google 소셜 로그인 연동`
- **Branch Strategy**:
  - `main` 브랜치는 항상 배포 가능한 상태를 유지합니다.
  - 기능 개발은 `feature/기능명` 브랜치를 생성하여 작업 후 Pull Request(PR)를 통해 병합합니다.

## 6. 리뷰 및 커뮤니케이션
- 코드 수정 시 상대방이 이해하기 쉽도록 주석(Comment)을 활용하여 복잡한 로직을 설명합니다.
- PR 요청 시 변경된 내용과 목적을 명확히 작성합니다.
