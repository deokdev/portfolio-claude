import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6">
            안녕하세요,
            <br />
            <span className="text-primary">개발자</span> 입니다
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Next.js, TypeScript, React를 활용한 웹 개발자입니다.
            사용자 경험을 중시하며 깔끔하고 효율적인 코드를 작성합니다.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-12">
            <Button size="lg" className="w-full sm:w-auto">
              프로젝트 보기
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              이력서 다운로드
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-6 mb-12">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={24} />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={24} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="mailto:example@email.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail size={24} />
              <span className="sr-only">Email</span>
            </a>
          </div>
          
          <div className="animate-bounce">
            <ArrowDown className="mx-auto text-muted-foreground" size={24} />
          </div>
        </div>
      </div>
    </section>
  );
}