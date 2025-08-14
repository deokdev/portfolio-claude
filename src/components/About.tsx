import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Globe, Smartphone } from "lucide-react";

export default function About() {
  const skills = [
    {
      icon: <Code size={24} />,
      title: "Frontend Development",
      description: "React, Next.js, TypeScript, Tailwind CSS를 활용한 모던 웹 개발",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
      icon: <Database size={24} />,
      title: "Backend Development", 
      description: "Node.js, Express, 데이터베이스 설계 및 API 개발",
      technologies: ["Node.js", "Express", "PostgreSQL", "MongoDB"]
    },
    {
      icon: <Globe size={24} />,
      title: "Web Technologies",
      description: "RESTful API, GraphQL, 웹 성능 최적화",
      technologies: ["REST API", "GraphQL", "Webpack", "Vite"]
    },
    {
      icon: <Smartphone size={24} />,
      title: "Mobile & Responsive",
      description: "반응형 웹 디자인 및 크로스 플랫폼 개발",
      technologies: ["Responsive Design", "PWA", "React Native"]
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              끊임없이 학습하고 성장하는 개발자로서, 
              사용자 중심의 웹 애플리케이션을 만들기 위해 노력합니다.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="text-primary">{skill.icon}</div>
                    <span className="text-lg">{skill.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{skill.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-primary/10 text-primary text-sm rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}