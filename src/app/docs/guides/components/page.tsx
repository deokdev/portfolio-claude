export default function ComponentsGuidePage() {
  return (
    <div className="max-w-4xl">
      <h1 id="컴포넌트-가이드" className="text-3xl font-bold mb-6">컴포넌트 가이드</h1>
      
      <p className="text-lg text-muted-foreground mb-8">
        이 가이드에서는 재사용 가능한 UI 컴포넌트를 만들고 사용하는 방법을 알아봅니다.
      </p>

      <h2 id="기본-컴포넌트" className="text-2xl font-semibold mb-4 mt-8">기본 컴포넌트</h2>

      <h3 id="button-컴포넌트" className="text-xl font-medium mb-3 mt-6">Button 컴포넌트</h3>
      
      <div className="bg-muted p-4 rounded-lg mb-6">
        <pre><code>{`import { Button } from '@/components/ui/button';

export default function Example() {
  return (
    <div className="space-x-4">
      <Button>기본 버튼</Button>
      <Button variant="outline">아웃라인 버튼</Button>
      <Button variant="ghost">고스트 버튼</Button>
    </div>
  );
}`}</code></pre>
      </div>

      <h4 id="버튼-변형" className="text-lg font-medium mb-3">버튼 변형</h4>
      <ul className="mb-6 space-y-2 ml-6">
        <li className="list-disc"><code>default</code>: 기본 스타일</li>
        <li className="list-disc"><code>outline</code>: 테두리만 있는 스타일</li>
        <li className="list-disc"><code>ghost</code>: 배경이 없는 스타일</li>
        <li className="list-disc"><code>destructive</code>: 경고/삭제용 스타일</li>
      </ul>

      <h2 id="card-컴포넌트" className="text-2xl font-semibold mb-4 mt-8">Card 컴포넌트</h2>
      <p className="mb-4">카드는 관련된 정보를 그룹화하는 데 사용됩니다.</p>

      <div className="bg-muted p-4 rounded-lg mb-6">
        <pre><code>{`import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CardExample() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>카드 제목</CardTitle>
      </CardHeader>
      <CardContent>
        <p>카드 내용이 여기에 들어갑니다.</p>
      </CardContent>
    </Card>
  );
}`}</code></pre>
      </div>

      <h2 id="커스텀-컴포넌트-만들기" className="text-2xl font-semibold mb-4 mt-8">커스텀 컴포넌트 만들기</h2>

      <h3 id="컴포넌트-파일-생성" className="text-xl font-medium mb-3 mt-6">1. 컴포넌트 파일 생성</h3>
      <p className="mb-4"><code>src/components/MyComponent.tsx</code> 파일을 만듭니다:</p>

      <div className="bg-muted p-4 rounded-lg mb-6">
        <pre><code>{`interface MyComponentProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function MyComponent({ 
  title, 
  description, 
  children 
}: MyComponentProps) {
  return (
    <div className="p-6 border rounded-lg">
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      {description && (
        <p className="text-gray-600 mb-4">{description}</p>
      )}
      {children}
    </div>
  );
}`}</code></pre>
      </div>

      <h3 id="컴포넌트-사용" className="text-xl font-medium mb-3 mt-6">2. 컴포넌트 사용</h3>
      <div className="bg-muted p-4 rounded-lg mb-6">
        <pre><code>{`import { MyComponent } from '@/components/MyComponent';

export default function Page() {
  return (
    <MyComponent 
      title="안녕하세요" 
      description="이것은 커스텀 컴포넌트입니다."
    >
      <p>추가 내용이 여기에 들어갑니다.</p>
    </MyComponent>
  );
}`}</code></pre>
      </div>

      <h2 id="베스트-프랙티스" className="text-2xl font-semibold mb-4 mt-8">베스트 프랙티스</h2>

      <h3 id="typescript-인터페이스-사용" className="text-xl font-medium mb-3 mt-6">1. TypeScript 인터페이스 사용</h3>
      <p className="mb-4">항상 props에 대한 TypeScript 인터페이스를 정의하세요:</p>
      <div className="bg-muted p-4 rounded-lg mb-6">
        <pre><code>{`interface ComponentProps {
  required: string;
  optional?: number;
  callback?: () => void;
}`}</code></pre>
      </div>

      <h3 id="기본값-설정" className="text-xl font-medium mb-3 mt-6">2. 기본값 설정</h3>
      <div className="bg-muted p-4 rounded-lg mb-6">
        <pre><code>{`export function Component({ 
  size = 'medium',
  variant = 'default'
}: ComponentProps) {
  // ...
}`}</code></pre>
      </div>

      <h2 id="다음-단계" className="text-2xl font-semibold mb-4 mt-8">다음 단계</h2>
      <ul className="mb-6 space-y-2">
        <li>
          <a href="/docs/guides/styling" className="text-primary underline">
            스타일링 가이드
          </a>
          에서 더 자세한 스타일링 방법을 알아보세요
        </li>
        <li>
          <a href="/docs/api/components" className="text-primary underline">
            API 레퍼런스
          </a>
          에서 모든 컴포넌트 API를 확인하세요
        </li>
      </ul>
    </div>
  );
}