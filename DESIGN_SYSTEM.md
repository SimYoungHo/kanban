# Design System (기초 디자인 시스템)

## 1. Color Palette (색상 팔레트)
안정적이고 직관적인 작업 환경을 제공하기 위해 부드러운 무채색 계열과 짙은 텍스트 색상을 사용합니다.

- **Background (웹페이지 배경)**: `#f4f5f7` (Very Light Gray) - 눈의 피로를 덜어주는 배경
- **Column Background (컬럼 배경)**: `#ebecf0` (Light Gray) - 보드 영역의 시각적 구분
- **Card Background (카드 배경)**: `#ffffff` (White) - 작업 카드의 대비를 높여 가독성 확보
- **Text Primary (주요 텍스트)**: `#172b4d` (Dark Navy) - 컬럼 제목 및 카드 텍스트
- **Drop Target Highlight (드롭 가능 영역)**: `#dfe1e6` (Gray) - 드래그 중 컬럼에 마우스 오버 시 표시

### 1.1 Auth 연동 추가 색상
- **Google Button Background**: `#ffffff` (White)
- **Google Button Text**: `#757575` (Dark Gray)
- **GitHub Button Background**: `#24292e` (Dark Black)
- **GitHub Button Text**: `#ffffff` (White)

## 2. Typography (타이포그래피)
- **Font Family**: `sans-serif` (시스템 기본 산세리프 폰트)
- **Column Title (컬럼 제목)**: `font-size: 16px`, `font-weight: bold`, `color: #172b4d`
- **Card Text (카드 본문)**: `font-size: 14px`, `color: #333` (디폴트)

## 3. Layout & Spacing (레이아웃 및 간격)
- **Board Gap**: `20px` (컬럼 간 간격)
- **Column Padding**: `10px`
- **Column Width**: `300px` (고정 또는 최소 너비)
- **Column Border Radius**: `8px`
- **Card Padding**: `10px`
- **Card Margin Bottom**: `8px` (카드 간 간격)
- **Card Border Radius**: `4px`
- **Login Modal**: 화면 중앙 정렬 (`display: flex; align-items: center; justify-content: center;`), `width: 400px; padding: 40px;`

## 4. Interaction & Effects (인터랙션 및 효과)
- **Card Shadow**: `box-shadow: 0 1px 2px rgba(0,0,0,0.1)` (기본 상태 약간의 입체감 부여)
- **Column Shadow**: `box-shadow: 0 1px 3px rgba(0,0,0,0.12)`
- **Modal Shadow**: `box-shadow: 0 4px 12px rgba(0,0,0,0.15)`
- **Cursor**: 
  - 기본 카드 호버 시: `cursor: grab`
  - 카드 클릭/드래그 시: `cursor: grabbing`
  - 버튼 호버 시: `cursor: pointer`, 약간의 `opacity` 조절 또는 배경색 변경.
- **Drag Opacity**: 드래그 중인 원본 카드는 `opacity: 0.5`로 변경하여 드래그 중임을 명확히 표시
