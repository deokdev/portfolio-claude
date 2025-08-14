"use client";

import { useEffect, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface HeadingItem {
  id: string;
  text: string;
  level: number;
  element: Element;
}

interface MinimapProps {
  className?: string;
}

export function Minimap({ className }: MinimapProps) {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  const extractHeadings = useCallback(() => {
    const headingElements = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const headingItems: HeadingItem[] = [];

    headingElements.forEach((element) => {
      const id = element.id || element.textContent?.toLowerCase().replace(/\s+/g, '-') || '';
      const text = element.textContent || '';
      const level = parseInt(element.tagName.charAt(1));

      // ID가 없으면 생성해서 할당
      if (!element.id && id) {
        element.id = id;
      }

      if (id && text) {
        headingItems.push({
          id,
          text,
          level,
          element,
        });
      }
    });

    setHeadings(headingItems);
    setIsVisible(headingItems.length > 3); // 헤딩이 3개 이상일 때만 표시
  }, []);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // 현재 화면에 보이는 헤딩 찾기
    let currentActiveId = '';
    let minDistance = Infinity;

    headings.forEach(({ id, element }) => {
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top + scrollTop;
      const distance = Math.abs(elementTop - scrollTop - 100); // 100px offset

      if (distance < minDistance && rect.top < windowHeight * 0.5) {
        minDistance = distance;
        currentActiveId = id;
      }
    });

    setActiveId(currentActiveId);
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  useEffect(() => {
    // DOM이 로드된 후 헤딩 추출
    const timer = setTimeout(extractHeadings, 100);
    
    // MutationObserver로 DOM 변경 감지
    const observer = new MutationObserver(extractHeadings);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [extractHeadings]);

  useEffect(() => {
    if (headings.length === 0) return;

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // 초기 스크롤 위치 설정

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  if (!isVisible || headings.length === 0) {
    return null;
  }

  return (
    <div className={cn(
      "fixed right-4 top-1/2 -translate-y-1/2 z-40",
      "hidden xl:block",
      "w-48 max-h-96 overflow-y-auto",
      "bg-background/95 backdrop-blur border rounded-lg shadow-lg",
      "p-3 transition-all duration-300 ease-in-out",
      "hover:shadow-xl hover:bg-background/98",
      className
    )}>
      <div className="text-xs font-semibold text-muted-foreground mb-2 px-2">
        문서 목차
      </div>
      
      <nav className="space-y-1">
        {headings.map(({ id, text, level }) => {
          const isActive = activeId === id;
          const isSubheading = level > 2;
          
          return (
            <button
              key={id}
              onClick={() => scrollToHeading(id)}
              className={cn(
                "block w-full text-left text-xs px-2 py-1.5 rounded transition-all duration-200",
                "hover:bg-accent hover:text-accent-foreground hover:scale-[1.02]",
                "focus:outline-none focus:bg-accent focus:text-accent-foreground focus:ring-1 focus:ring-primary/50",
                "active:scale-[0.98]",
                isActive && "bg-primary/10 text-primary font-medium border-l-2 border-primary shadow-sm",
                isSubheading && "ml-3 text-muted-foreground",
                level === 1 && "font-medium",
                level === 2 && "font-normal",
                level >= 3 && "text-xs opacity-80"
              )}
              title={text}
            >
              <span className="line-clamp-2 leading-tight">
                {text}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-3 pt-2 border-t border-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-primary/30 rounded-full animate-pulse"></div>
          <span>현재 위치</span>
        </div>
      </div>
    </div>
  );
}