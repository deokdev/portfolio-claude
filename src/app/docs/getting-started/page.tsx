export default function GettingStartedPage() {
  return (
    <div className="max-w-4xl">
      <h1 id="시작하기" className="text-3xl font-bold mb-6">시작하기</h1>
      
      <p className="text-lg text-muted-foreground mb-8">
        환영합니다! 이 문서는 프로젝트를 빠르게 시작할 수 있도록 도와드립니다.
      </p>

      <h2 id="개요" className="text-2xl font-semibold mb-4 mt-8">개요</h2>
      <p className="mb-6">
        이 프레임워크는 현대적인 웹 애플리케이션을 구축하기 위한 도구와 컴포넌트를 제공합니다.
      </p>

      <h3 id="주요-특징" className="text-xl font-medium mb-4">주요 특징</h3>
      <ul className="mb-6 space-y-2">
        <li className="flex items-center gap-2">
          <span className="text-green-500">⚡</span>
          <strong>빠른 성능</strong>: 최적화된 번들 크기와 렌더링
        </li>
        <li className="flex items-center gap-2">
          <span className="text-blue-500">🎨</span>
          <strong>유연한 스타일링</strong>: Tailwind CSS 기반 디자인 시스템
        </li>
        <li className="flex items-center gap-2">
          <span className="text-purple-500">📱</span>
          <strong>반응형</strong>: 모바일 퍼스트 디자인
        </li>
        <li className="flex items-center gap-2">
          <span className="text-indigo-500">🔧</span>
          <strong>TypeScript</strong>: 완전한 타입 지원
        </li>
        <li className="flex items-center gap-2">
          <span className="text-orange-500">🧩</span>
          <strong>컴포넌트</strong>: 재사용 가능한 UI 컴포넌트
        </li>
      </ul>

      <h2 id="빠른-시작" className="text-2xl font-semibold mb-4 mt-8">빠른 시작</h2>

      <h3 id="설치" className="text-xl font-medium mb-3 mt-6">1. 설치</h3>
      <p className="mb-4">터미널에서 다음 명령어를 실행하세요:</p>
      <div className="bg-muted p-4 rounded-lg mb-6 font-mono text-sm overflow-x-auto">
        <div className="text-green-600 dark:text-green-400">$ npm create next-app@latest my-project</div>
        <div className="text-blue-600 dark:text-blue-400">$ cd my-project</div>
        <div className="text-purple-600 dark:text-purple-400">$ npm install</div>
      </div>

      <h3 id="개발-서버-실행" className="text-xl font-medium mb-3 mt-6">2. 개발 서버 실행</h3>
      <div className="bg-muted p-4 rounded-lg mb-6 font-mono text-sm">
        <div className="text-green-600 dark:text-green-400">$ npm run dev</div>
      </div>
      <p className="mb-6">
        이제 <a href="http://localhost:3000" className="text-primary underline">http://localhost:3000</a>에서 애플리케이션을 확인할 수 있습니다.
      </p>

      <h3 id="첫-번째-페이지-만들기" className="text-xl font-medium mb-3 mt-6">3. 첫 번째 페이지 만들기</h3>
      <p className="mb-4"><code className="bg-muted px-2 py-1 rounded text-sm">src/app/page.tsx</code> 파일을 수정하여 첫 번째 페이지를 만들어보세요:</p>
      <div className="bg-muted p-4 rounded-lg mb-6 font-mono text-sm overflow-x-auto">
        <pre>{`export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4">
        환영합니다!
      </h1>
      <p className="text-lg text-gray-600">
        첫 번째 Next.js 애플리케이션입니다.
      </p>
    </div>
  );
}`}</pre>
      </div>

      <h2 id="다음-단계" className="text-2xl font-semibold mb-4 mt-8">다음 단계</h2>
      <ul className="mb-6 space-y-2">
        <li>
          <a href="/docs/getting-started/installation" className="text-primary underline">
            설치 가이드
          </a>
          에서 자세한 설치 방법을 확인하세요
        </li>
        <li>
          <a href="/docs/getting-started/configuration" className="text-primary underline">
            설정
          </a>
          에서 프로젝트 설정을 알아보세요
        </li>
        <li>
          <a href="/docs/guides/components" className="text-primary underline">
            컴포넌트 가이드
          </a>
          에서 UI 컴포넌트 사용법을 배워보세요
        </li>
      </ul>

      <hr className="my-8 border-border" />
      
      <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg">
        <p className="flex items-start gap-2">
          <span className="text-blue-500">💡</span>
          <span>
            <strong>팁</strong>: 개발 중에 문제가 발생하면 개발자 도구의 콘솔을 확인해보세요.
          </span>
        </p>
      </div>
    </div>
  );
}