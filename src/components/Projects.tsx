import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "FumaDocs - 개발자 문서 사이트",
      description: "Next.js 14와 MDX를 활용한 현대적인 개발자 문서 사이트입니다. 풀텍스트 검색, 다크모드, 반응형 디자인을 지원하며 Git 기반 콘텐츠 관리를 제공합니다.",
      image: "/api/placeholder/400/250",
      technologies: ["Next.js 14", "MDX", "Tailwind CSS", "Flexsearch", "TypeScript"],
      github: "https://github.com/fuma-nama/fumadocs",
      live: "/docs",
      featured: true,
      highlight: "documentation"
    },
    {
      title: "E-Commerce Platform",
      description: "Next.js와 TypeScript로 구축한 풀스택 전자상거래 플랫폼입니다. Stripe 결제 연동 및 관리자 대시보드가 포함되어 있습니다.",
      image: "/api/placeholder/400/250",
      technologies: ["Next.js", "TypeScript", "Stripe", "Prisma"],
      github: "https://github.com",
      live: "https://example.com",
      featured: true
    },
    {
      title: "Weather Dashboard",
      description: "OpenWeather API를 활용한 날씨 대시보드입니다. 위치 기반 날씨 정보와 5일 예보를 제공합니다.",
      image: "/api/placeholder/400/250",
      technologies: ["React", "Chart.js", "OpenWeather API"],
      github: "https://github.com",
      live: "https://example.com",
      featured: false
    },
    {
      title: "Blog Platform",
      description: "Next.js와 MDX로 구축한 개인 블로그 플랫폼입니다. SEO 최적화와 다크 모드를 지원합니다.",
      image: "/api/placeholder/400/250",
      technologies: ["Next.js", "MDX", "Tailwind CSS"],
      github: "https://github.com",
      live: "https://example.com",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              다양한 기술 스택으로 구현한 프로젝트들을 소개합니다.
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-8">주요 프로젝트</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <Card key={index} className={`overflow-hidden hover:shadow-lg transition-shadow ${project.highlight === 'documentation' ? 'ring-2 ring-blue-500/20 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20' : ''}`}>
                  <div className="aspect-video bg-muted relative">
                    <div className={`absolute inset-0 flex items-center justify-center ${
                      project.highlight === 'documentation' 
                        ? 'bg-gradient-to-br from-blue-500/10 to-indigo-500/10' 
                        : 'bg-gradient-to-br from-primary/20 to-primary/5'
                    }`}>
                      {project.highlight === 'documentation' ? (
                        <div className="text-center">
                          <div className="text-4xl mb-2">📚</div>
                          <span className="text-muted-foreground text-sm">Documentation Site</span>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">Project Image</span>
                      )}
                    </div>
                    {project.highlight === 'documentation' && (
                      <div className="absolute top-3 right-3 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full text-xs font-medium">
                        Documentation
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-secondary text-secondary-foreground text-sm rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github size={16} className="mr-2" />
                          GitHub
                        </a>
                      </Button>
                      <Button size="sm" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={16} className="mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-8">기타 프로젝트</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((project, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github size={14} className="mr-1" />
                          Code
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={14} className="mr-1" />
                          Demo
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}