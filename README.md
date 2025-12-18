# 비타민 한의원 링크 인 바이오

비타민 한의원의 SNS 프로필에 배치할 링크 인 바이오 서비스입니다.

## 주요 기능

- 🔗 **링크 모음**: 카카오톡, 홈페이지, 블로그, 인스타그램, 스레드
- 🌙 **다크/라이트 테마**: 시스템 설정 연동 + 수동 전환
- 📝 **문의하기**: 모달 폼 → Notion 데이터베이스 저장
- 📊 **통계**: Google Analytics 4 이벤트 추적

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example`을 `.env.local`로 복사하고 값을 입력하세요.

```bash
cp .env.example .env.local
```

**필요한 환경 변수:**

| 변수명 | 설명 | 필수 |
|--------|------|------|
| `NOTION_API_KEY` | Notion Integration 키 | 선택 (없으면 시뮬레이션) |
| `NOTION_DATABASE_ID` | Notion 데이터베이스 ID | 선택 |
| `NEXT_PUBLIC_GA_ID` | GA4 측정 ID | 선택 |

### 3. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인하세요.

## Notion 설정 가이드

### 1. Integration 생성

1. [My Integrations](https://www.notion.so/my-integrations)에서 새 Integration 생성
2. `Internal Integration` 선택
3. `NOTION_API_KEY`로 발급받은 시크릿 키 사용

### 2. 데이터베이스 생성

아래 속성을 가진 데이터베이스를 생성하세요:

| 속성명 | 타입 |
|--------|------|
| 이름 | Title |
| 전화번호 | Phone |
| 상태 | Select (신규/확인/완료) |
| 메모 | Text |

### 3. Integration 연결

데이터베이스 우측 상단 `...` → `Connections` → Integration 추가

### 4. 데이터베이스 ID 확인

데이터베이스 URL: `https://notion.so/[DATABASE_ID]?v=...`

## 배포

### Vercel (권장)

```bash
npm install -g vercel
vercel
```

환경 변수는 Vercel 대시보드에서 설정하세요.

## 기술 스택

- **프레임워크**: Next.js 14 (App Router)
- **스타일링**: Tailwind CSS
- **아이콘**: Lucide React
- **데이터 저장**: Notion API
- **분석**: Google Analytics 4

## 프로젝트 구조

```
├── app/
│   ├── api/inquiry/route.ts  # Notion API 연동
│   ├── globals.css           # 전역 스타일, 테마 변수
│   ├── layout.tsx            # 루트 레이아웃
│   └── page.tsx              # 메인 페이지
├── components/
│   ├── GoogleAnalytics.tsx   # GA4 스크립트
│   ├── InquiryButton.tsx     # 문의하기 버튼
│   ├── InquiryModal.tsx      # 문의하기 모달
│   ├── LinkButton.tsx        # 링크 버튼
│   ├── ProfileSection.tsx    # 프로필 영역
│   └── ThemeToggle.tsx       # 테마 토글
├── lib/
│   ├── analytics.ts          # GA4 이벤트 함수
│   └── data.ts               # 링크 데이터
└── public/
    └── logo.png              # 로고 이미지
```

## 라이선스

© 2025 비타민 한의원. All rights reserved.
