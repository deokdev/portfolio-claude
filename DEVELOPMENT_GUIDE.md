# 포트폴리오 웹사이트 개발 가이드

이 문서는 현재 포트폴리오 웹사이트의 코드를 작성할 때 따라한 과정과 패턴을 설명합니다. 동일한 구조로 웹사이트를 만들고 싶다면 이 가이드를 참고하세요.

## 📋 목차

1. [기술 스택](#기술-스택)
2. [프로젝트 초기 설정](#프로젝트-초기-설정)
3. [프로젝트 구조](#프로젝트-구조)
4. [shadcn/ui 설정](#shadcnui-설정)
5. [컴포넌트 구현](#컴포넌트-구현)
6. [포트폴리오 메인 페이지](#포트폴리오-메인-페이지)
7. [문서 사이트 구현](#문서-사이트-구현)
8. [Minimap 기능](#minimap-기능)
9. [스타일링 패턴](#스타일링-패턴)
10. [베스트 프랙티스](#베스트-프랙티스)

## 🛠 기술 스택

- **Frontend Framework**: Next.js 15 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **UI 컴포넌트**: shadcn/ui
- **아이콘**: Lucide React
- **폰트**: Geist Sans, Geist Mono

## 🚀 프로젝트 초기 설정

### 1. Next.js 프로젝트 생성

```bash
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd portfolio
```

### 2. 필요한 패키지 설치

```bash
# shadcn/ui 의존성
npm install lucide-react class-variance-authority clsx tailwind-merge

# shadcn/ui CLI 초기화
npx shadcn@latest init
```

### 3. shadcn/ui 컴포넌트 설치

```bash
npx shadcn@latest add button card input
```

## 📁 프로젝트 구조

```
src/
├── app/                    # App Router 페이지
│   ├── docs/              # 문서 사이트
│   │   ├── layout.tsx     # 문서 레이아웃
│   │   ├── page.tsx       # 문서 홈페이지
│   │   ├── getting-started/
│   │   ├── guides/
│   │   └── api/
│   ├── globals.css        # 전역 스타일
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 메인 홈페이지
├── components/            # 재사용 컴포넌트
│   ├── ui/               # shadcn/ui 컴포넌트
│   ├── docs/             # 문서 사이트 컴포넌트
│   ├── Header.tsx        # 메인 헤더
│   └── Projects.tsx      # 프로젝트 섹션
└── lib/
    └── utils.ts          # 유틸리티 함수
```

## ⚙️ shadcn/ui 설정

### components.json 설정

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

### 유틸리티 함수 (`src/lib/utils.ts`)

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## 🧩 컴포넌트 구현

### 1. TypeScript 인터페이스 정의

```typescript
interface ProjectData {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  highlight?: string;
}
```

### 2. 반응형 디자인 패턴

```typescript
<div className={cn(
  "grid gap-6",
  "grid-cols-1",           // 모바일: 1열
  "md:grid-cols-2",        // 태블릿: 2열  
  "lg:grid-cols-3"         // 데스크톱: 3열
)}>
```

### 3. 상태 관리

```typescript
const [sidebarOpen, setSidebarOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState('');
const pathname = usePathname();
```

## 📱 포트폴리오 메인 페이지

### 섹션 구조

1. **Header**: 네비게이션 메뉴 (모바일 햄버거 메뉴 포함)
2. **Hero**: 메인 소개 섹션
3. **About**: 자기 소개
4. **Projects**: 프로젝트 쇼케이스 (featured/other 분리)
5. **Contact**: 연락처 정보

### 프로젝트 데이터 구조

```typescript
const projects = [
  {
    title: "프로젝트 이름",
    description: "프로젝트 설명...",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/...",
    live: "/demo",
    featured: true,
    highlight: "special-feature"
  }
];
```

## 📚 문서 사이트 구현

### 1. 레이아웃 구조

- **DocsLayout**: 헤더, 사이드바, 메인 콘텐츠 영역
- **DocsSidebar**: 계층적 네비게이션
- **Minimap**: 문서 내 목차 네비게이션

### 2. 페이지 구성

```typescript
// 문서 페이지 기본 구조
export default function DocPage() {
  return (
    <div className="max-w-4xl">
      <h1 id="페이지-제목" className="text-3xl font-bold mb-6">
        페이지 제목
      </h1>
      <p className="text-lg text-muted-foreground mb-8">
        페이지 설명
      </p>
      {/* 콘텐츠 */}
    </div>
  );
}
```

### 3. 헤딩 ID 규칙

- 모든 헤딩에 `id` 속성 추가
- 한글은 하이픈으로 연결: `id="시작하기"` → `id="컴포넌트-가이드"`
- 영문은 kebab-case: `id="getting-started"`

## 🗺 Minimap 기능

### 핵심 구현 로직

```typescript
// 헤딩 추출
const extractHeadings = useCallback(() => {
  const headingElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
  const headingItems: HeadingItem[] = [];

  headingElements.forEach((element) => {
    const id = element.id || element.textContent?.toLowerCase().replace(/\s+/g, '-') || '';
    const text = element.textContent || '';
    const level = parseInt(element.tagName.charAt(1));

    if (id && text) {
      headingItems.push({ id, text, level, element });
    }
  });

  setHeadings(headingItems);
  setIsVisible(headingItems.length > 3); // 3개 이상일 때만 표시
}, []);

// 스크롤 추적
const handleScroll = useCallback(() => {
  let currentActiveId = '';
  let minDistance = Infinity;

  headings.forEach(({ id, element }) => {
    const rect = element.getBoundingClientRect();
    const elementTop = rect.top + window.scrollY;
    const distance = Math.abs(elementTop - window.scrollY - 100);

    if (distance < minDistance && rect.top < window.innerHeight * 0.5) {
      minDistance = distance;
      currentActiveId = id;
    }
  });

  setActiveId(currentActiveId);
}, [headings]);
```

### Minimap 스타일링

```typescript
<div className={cn(
  "fixed right-4 top-1/2 -translate-y-1/2 z-40",
  "hidden xl:block",
  "w-48 max-h-96 overflow-y-auto",
  "bg-background/95 backdrop-blur border rounded-lg shadow-lg",
  "p-3 transition-all duration-300 ease-in-out",
  "hover:shadow-xl hover:bg-background/98"
)}>
```

## 🎨 스타일링 패턴

### 1. 색상 시스템

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  --muted: 210 40% 96%;
  /* ... */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... */
}
```

### 2. 반응형 유틸리티

```typescript
const responsiveClasses = {
  container: "container mx-auto px-4 sm:px-6 lg:px-8",
  grid: "grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  text: "text-sm sm:text-base lg:text-lg"
};
```

### 3. 애니메이션 패턴

```typescript
// 호버 효과
"hover:scale-[1.02] hover:shadow-lg transition-all duration-200"

// 포커스 상태
"focus:outline-none focus:ring-1 focus:ring-primary/50"

// 로딩 상태
"animate-pulse"
```

## ✅ 베스트 프랙티스

### 1. 컴포넌트 구조

```typescript
// 인터페이스 정의
interface ComponentProps {
  required: string;
  optional?: boolean;
  children?: React.ReactNode;
}

// 기본값 설정
export function Component({ 
  required,
  optional = false,
  children 
}: ComponentProps) {
  return (
    <div className={cn("base-styles", optional && "conditional-styles")}>
      {children}
    </div>
  );
}
```

### 2. 상태 관리

- `useState`로 로컬 상태 관리
- `useCallback`으로 함수 최적화
- `useEffect`로 부수 효과 처리

### 3. 접근성

- 시맨틱 HTML 사용
- ARIA 레이블 추가
- 키보드 네비게이션 지원

### 4. SEO

- Next.js 메타데이터 API 활용
- 구조화된 데이터 마크업
- 이미지 최적화

### 5. 성능 최적화

- 동적 import 사용
- 이미지 지연 로딩
- CSS-in-JS 최적화

## 🚦 개발 워크플로우

### 1. 컴포넌트 개발 순서

1. 인터페이스 정의
2. 기본 구조 작성
3. 스타일링 적용
4. 상호작용 로직 구현
5. 반응형 디자인 적용
6. 접근성 검토

### 2. 코드 스타일

- TypeScript strict 모드 사용
- ESLint + Prettier 설정
- 컴포넌트 단위 파일 분리
- 명확한 네이밍 컨벤션

### 3. 테스트

```bash
# 개발 서버 실행
npm run dev

# 빌드 테스트
npm run build

# 타입 체크
npm run type-check
```

이 가이드를 따라하면 동일한 구조와 품질의 포트폴리오 웹사이트를 만들 수 있습니다. 각 단계를 순서대로 진행하며, 필요에 따라 커스터마이징하세요.