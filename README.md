# Claude Next.js Starterkit

Next.js 15 기반 프로덕션 레디 스타터킷입니다. 복잡한 초기 설정 없이 바로 개발을 시작할 수 있도록 핵심 기능이 미리 구성되어 있습니다.

## 기술 스택

| 항목 | 버전 | 설명 |
|------|------|------|
| Next.js | 15.x | App Router, Turbopack 기본 |
| React | 19.x | 최신 React |
| TypeScript | 5.x | strict 모드 |
| TailwindCSS | v4 | CSS-native 설정, tailwind.config 없음 |
| shadcn/ui | latest | new-york 스타일 |
| next-themes | latest | 다크모드 지원 |
| lucide-react | latest | 아이콘 |

## 기능 목록

- **다크모드**: 시스템 / 라이트 / 다크 3가지 테마 전환
- **반응형 레이아웃**: 모바일(Sheet 사이드바) ~ 데스크탑(3-column) 대응
- **푸터**: 저작권 및 기술 스택 정보
- **샘플 페이지**: Hero / Features / CTA 섹션 포함
- **Prettier**: prettier-plugin-tailwindcss로 클래스 자동 정렬

## 시작 방법

### 1. 설치

```bash
git clone <repo-url>
cd claude-nextjs-starterkit
npm install
```

### 2. 환경변수 설정

```bash
cp .env.example .env.local
```

`.env.local`을 열어 필요한 값을 입력합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`에 접속합니다.

### 4. 빌드

```bash
npm run build
npm start
```

## 디렉토리 구조

```
claude-nextjs-starterkit/
├── app/
│   ├── globals.css          # TailwindCSS v4 + shadcn CSS 변수
│   ├── layout.tsx           # 루트 레이아웃 (ThemeProvider, 3-column)
│   └── page.tsx             # 메인 페이지 (Hero / Features / CTA)
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # 헤더 (ThemeToggle, MobileSidebar 포함)
│   │   ├── Sidebar.tsx      # 사이드바 + SidebarContent (재사용)
│   │   ├── MobileSidebar.tsx # 모바일 Sheet 사이드바
│   │   ├── RightPanel.tsx   # 우측 패널
│   │   ├── Footer.tsx       # 푸터
│   │   └── ThemeToggle.tsx  # 테마 토글 드롭다운
│   ├── providers/
│   │   └── ThemeProvider.tsx # next-themes 래퍼
│   └── ui/                  # shadcn/ui 컴포넌트
├── lib/
│   └── utils.ts             # cn() 유틸리티
├── types/
│   └── index.ts             # 공통 타입 정의
├── .env.example             # 환경변수 예시
├── .prettierrc              # Prettier 설정
└── components.json          # shadcn/ui 설정
```

## 추가 shadcn 컴포넌트 설치

```bash
npx shadcn@latest add <component-name>
```

## 라이선스

MIT
