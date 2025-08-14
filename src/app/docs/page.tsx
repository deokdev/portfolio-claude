import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Code2, Rocket, Settings } from 'lucide-react';

export default function DocsHomePage() {
  const sections = [
    {
      title: "시작하기",
      description: "프로젝트 설정 및 기본 구성 방법을 알아보세요",
      icon: <Rocket className="h-6 w-6" />,
      href: "/docs/getting-started",
      items: ["설치", "설정", "첫 번째 프로젝트"]
    },
    {
      title: "가이드",
      description: "단계별 가이드와 모범 사례를 확인하세요",
      icon: <BookOpen className="h-6 w-6" />,
      href: "/docs/guides",
      items: ["컴포넌트 생성", "스타일링", "배포"]
    },
    {
      title: "API 레퍼런스",
      description: "전체 API 문서와 예제를 찾아보세요",
      icon: <Code2 className="h-6 w-6" />,
      href: "/docs/api",
      items: ["컴포넌트", "유틸리티", "훅"]
    },
    {
      title: "설정",
      description: "고급 설정 및 커스터마이징 옵션",
      icon: <Settings className="h-6 w-6" />,
      href: "/docs/configuration",
      items: ["환경 변수", "빌드 설정", "플러그인"]
    }
  ];

  return (
    <div className="max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">문서</h1>
        <p className="text-xl text-muted-foreground mb-6">
          개발에 필요한 모든 정보를 한 곳에서 찾아보세요.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {sections.map((section, index) => (
          <Link key={index} href={section.href} className="block">
            <Card className="h-full hover:shadow-lg transition-all duration-200 hover:bg-accent/50 border-2 hover:border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="text-primary">{section.icon}</div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{section.description}</p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-primary rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="bg-muted/30 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">빠른 시작</h2>
        <p className="text-muted-foreground mb-4">
          5분 안에 프로젝트를 시작해보세요.
        </p>
        <div className="bg-muted p-4 rounded-md font-mono text-sm">
          <div className="text-green-600 dark:text-green-400">$ npm create next-app@latest my-project</div>
          <div className="text-blue-600 dark:text-blue-400">$ cd my-project</div>
          <div className="text-purple-600 dark:text-purple-400">$ npm run dev</div>
        </div>
      </div>
    </div>
  );
}