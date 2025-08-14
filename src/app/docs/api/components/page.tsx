export default function ComponentsAPIPage() {
  return (
    <div className="max-w-4xl">
      <h1 id="컴포넌트-api" className="text-3xl font-bold mb-6">컴포넌트 API</h1>
      
      <p className="text-lg text-muted-foreground mb-8">
        이 페이지에서는 모든 UI 컴포넌트의 API 레퍼런스를 확인할 수 있습니다.
      </p>

      <h2 id="button" className="text-2xl font-semibold mb-4 mt-8">Button</h2>
      <p className="mb-4">버튼 컴포넌트는 사용자 상호작용을 위한 기본 요소입니다.</p>

      <h3 id="button-props" className="text-xl font-medium mb-3 mt-6">Props</h3>
      <div className="overflow-x-auto mb-6">
        <table className="w-full border-collapse border border-border">
          <thead>
            <tr>
              <th className="border border-border px-4 py-2 bg-muted font-semibold text-left">이름</th>
              <th className="border border-border px-4 py-2 bg-muted font-semibold text-left">타입</th>
              <th className="border border-border px-4 py-2 bg-muted font-semibold text-left">기본값</th>
              <th className="border border-border px-4 py-2 bg-muted font-semibold text-left">설명</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border px-4 py-2"><code>variant</code></td>
              <td className="border border-border px-4 py-2 text-sm"><code>'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'</code></td>
              <td className="border border-border px-4 py-2"><code>'default'</code></td>
              <td className="border border-border px-4 py-2">버튼의 스타일 변형</td>
            </tr>
            <tr>
              <td className="border border-border px-4 py-2"><code>size</code></td>
              <td className="border border-border px-4 py-2 text-sm"><code>'default' | 'sm' | 'lg' | 'icon'</code></td>
              <td className="border border-border px-4 py-2"><code>'default'</code></td>
              <td className="border border-border px-4 py-2">버튼의 크기</td>
            </tr>
            <tr>
              <td className="border border-border px-4 py-2"><code>asChild</code></td>
              <td className="border border-border px-4 py-2"><code>boolean</code></td>
              <td className="border border-border px-4 py-2"><code>false</code></td>
              <td className="border border-border px-4 py-2">자식 요소로 렌더링할지 여부</td>
            </tr>
            <tr>
              <td className="border border-border px-4 py-2"><code>disabled</code></td>
              <td className="border border-border px-4 py-2"><code>boolean</code></td>
              <td className="border border-border px-4 py-2"><code>false</code></td>
              <td className="border border-border px-4 py-2">버튼 비활성화 여부</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="button-예제" className="text-xl font-medium mb-3 mt-6">예제</h3>
      <div className="bg-muted p-4 rounded-lg mb-8">
        <pre><code>{`import { Button } from '@/components/ui/button';

// 기본 버튼
<Button>클릭하세요</Button>

// 변형과 크기
<Button variant="outline" size="lg">큰 아웃라인 버튼</Button>

// 비활성화된 버튼
<Button disabled>비활성화됨</Button>

// 링크로 사용
<Button asChild>
  <Link href="/docs">문서 보기</Link>
</Button>`}</code></pre>
      </div>

      <h2 id="card" className="text-2xl font-semibold mb-4 mt-8">Card</h2>
      <p className="mb-4">카드 컴포넌트는 관련 정보를 그룹화하는 컨테이너입니다.</p>

      <h3 id="card-하위-컴포넌트" className="text-xl font-medium mb-3 mt-6">하위 컴포넌트</h3>
      <ul className="mb-6 space-y-2 ml-6">
        <li className="list-disc"><strong>Card</strong>: 메인 카드 컨테이너</li>
        <li className="list-disc"><strong>CardHeader</strong>: 카드 헤더 영역</li>
        <li className="list-disc"><strong>CardTitle</strong>: 카드 제목</li>
        <li className="list-disc"><strong>CardDescription</strong>: 카드 설명</li>
        <li className="list-disc"><strong>CardContent</strong>: 카드 본문 내용</li>
        <li className="list-disc"><strong>CardFooter</strong>: 카드 푸터 영역</li>
      </ul>

      <h3 id="card-예제" className="text-xl font-medium mb-3 mt-6">예제</h3>
      <div className="bg-muted p-4 rounded-lg mb-8">
        <pre><code>{`import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>카드 제목</CardTitle>
    <CardDescription>카드에 대한 설명</CardDescription>
  </CardHeader>
  <CardContent>
    <p>여기에 카드의 주요 내용이 들어갑니다.</p>
  </CardContent>
  <CardFooter>
    <Button>액션 버튼</Button>
  </CardFooter>
</Card>`}</code></pre>
      </div>

      <h2 id="input" className="text-2xl font-semibold mb-4 mt-8">Input</h2>
      <p className="mb-4">텍스트 입력을 위한 폼 컴포넌트입니다.</p>

      <h3 id="input-props" className="text-xl font-medium mb-3 mt-6">Props</h3>
      <div className="overflow-x-auto mb-6">
        <table className="w-full border-collapse border border-border">
          <thead>
            <tr>
              <th className="border border-border px-4 py-2 bg-muted font-semibold text-left">이름</th>
              <th className="border border-border px-4 py-2 bg-muted font-semibold text-left">타입</th>
              <th className="border border-border px-4 py-2 bg-muted font-semibold text-left">기본값</th>
              <th className="border border-border px-4 py-2 bg-muted font-semibold text-left">설명</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border px-4 py-2"><code>type</code></td>
              <td className="border border-border px-4 py-2"><code>string</code></td>
              <td className="border border-border px-4 py-2"><code>'text'</code></td>
              <td className="border border-border px-4 py-2">입력 필드의 타입</td>
            </tr>
            <tr>
              <td className="border border-border px-4 py-2"><code>placeholder</code></td>
              <td className="border border-border px-4 py-2"><code>string</code></td>
              <td className="border border-border px-4 py-2"><code>undefined</code></td>
              <td className="border border-border px-4 py-2">플레이스홀더 텍스트</td>
            </tr>
            <tr>
              <td className="border border-border px-4 py-2"><code>disabled</code></td>
              <td className="border border-border px-4 py-2"><code>boolean</code></td>
              <td className="border border-border px-4 py-2"><code>false</code></td>
              <td className="border border-border px-4 py-2">입력 필드 비활성화 여부</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="input-예제" className="text-xl font-medium mb-3 mt-6">예제</h3>
      <div className="bg-muted p-4 rounded-lg mb-8">
        <pre><code>{`import { Input } from '@/components/ui/input';

// 기본 입력 필드
<Input placeholder="이름을 입력하세요" />

// 제어된 입력 필드
const [value, setValue] = useState('');

<Input 
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="제어된 입력"
/>

// 다양한 타입
<Input type="email" placeholder="이메일" />
<Input type="password" placeholder="비밀번호" />`}</code></pre>
      </div>

      <h2 id="공통-props" className="text-2xl font-semibold mb-4 mt-8">공통 Props</h2>
      <p className="mb-4">모든 컴포넌트는 다음 공통 props를 지원합니다:</p>
      <ul className="mb-6 space-y-2 ml-6">
        <li className="list-disc"><code>className</code>: 추가 CSS 클래스</li>
        <li className="list-disc"><code>id</code>: HTML ID 속성</li>
        <li className="list-disc"><code>data-*</code>: 데이터 속성</li>
        <li className="list-disc">기타 HTML 속성들</li>
      </ul>

      <h2 id="커스터마이징" className="text-2xl font-semibold mb-4 mt-8">커스터마이징</h2>

      <h3 id="css-변수" className="text-xl font-medium mb-3 mt-6">CSS 변수</h3>
      <p className="mb-4">컴포넌트의 스타일은 CSS 변수를 통해 커스터마이징할 수 있습니다:</p>
      <div className="bg-muted p-4 rounded-lg mb-6">
        <pre><code>{`:root {
  --primary: 222.2 84% 4.9%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96%;
  --secondary-foreground: 222.2 84% 4.9%;
  /* ... */
}`}</code></pre>
      </div>
    </div>
  );
}