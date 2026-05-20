# 구현 계획: Supabase 소셜 로그인 연동

## 목표
기존 칸반 보드 애플리케이션에 Supabase를 활용한 소셜 로그인(Google, GitHub) 기능을 추가하고, 이와 관련된 모든 설계 문서를 최신화합니다.

## 1단계: 설계 문서 업데이트
현재 작성된 문서를 인증(Auth) 기능이 포함된 스펙으로 수정합니다.
- `PRD.md`: 소셜 로그인 요구사항 추가 (인증된 사용자만 보드 접근 가능).
- `TRD.md`: Supabase CDN SDK 연동, 세션 기반 라우팅 제어 방식 추가.
- `USER_FLOW.md`: 접속 -> 로그인 분기 -> 인증 -> 보드 접근의 흐름으로 Mermaid 차트 업데이트.
- `DATABASE_DESIGN.md`: Supabase 기본 `auth.users` 테이블과 기존 칸반 데이터의 연관 관계 개념 추가.
- `DESIGN_SYSTEM.md`: 로그인 모달/화면 및 소셜 로그인 버튼(Google, GitHub)의 스타일 가이드 추가.
- `TASKS.md`: Supabase 연동 관련 체크리스트 추가.
- `CONVENTION.md`: 환경 변수 또는 키 관리 주의사항 추가.

## 2단계: 로그인 UI 구현 (HTML & CSS)
- `index.html`: 로그인 모달 또는 오버레이 레이아웃 추가 (초기에는 보드를 숨기고 로그인 화면 표시).
- `style.css`: 로그인 화면, 소셜 로그인 버튼(브랜드 색상 포함) 스타일링.

## 3단계: Supabase 로직 구현 (JavaScript)
- `index.html`에 Supabase JS CDN 스크립트 추가 (`@supabase/supabase-js`).
- `script.js`:
  - Supabase 클라이언트 초기화 (Config 변수 세팅).
  - 세션 체크 로직: 세션이 있으면 보드 렌더링, 없으면 로그인 화면 렌더링.
  - Google, GitHub 로그인 버튼에 `signInWithOAuth` 이벤트 연동.
  - 로그아웃 기능 추가 및 상단 헤더에 로그아웃 버튼 배치.

## 검증
- 비로그인 시 칸반 보드에 접근하지 못하고 로그인 화면이 표시되는지 확인.
- Google, GitHub 버튼 클릭 시 OAuth 인증 팝업이 뜨고 로그인 처리가 되는지 확인.
- 로그인 성공 후 정상적으로 칸반 보드가 표시되고 로컬 스토리지 CRUD가 작동하는지 확인.
- 로그아웃 시 세션이 파기되고 다시 로그인 화면으로 돌아가는지 확인.
