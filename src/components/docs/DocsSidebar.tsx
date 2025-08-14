"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronRight, FileText, Folder } from 'lucide-react';

interface NavItem {
  title: string;
  href?: string;
  items?: NavItem[];
}

const navigation: NavItem[] = [
  {
    title: "시작하기",
    items: [
      { title: "소개", href: "/docs/getting-started" },
      { title: "설치", href: "/docs/getting-started/installation" },
      { title: "설정", href: "/docs/getting-started/configuration" },
    ]
  },
  {
    title: "가이드",
    items: [
      { title: "컴포넌트", href: "/docs/guides/components" },
      { title: "스타일링", href: "/docs/guides/styling" },
      { title: "라우팅", href: "/docs/guides/routing" },
      { title: "상태 관리", href: "/docs/guides/state-management" },
    ]
  },
  {
    title: "API 레퍼런스",
    items: [
      { title: "컴포넌트 API", href: "/docs/api/components" },
      { title: "유틸리티 함수", href: "/docs/api/utilities" },
      { title: "훅", href: "/docs/api/hooks" },
      { title: "타입", href: "/docs/api/types" },
    ]
  },
  {
    title: "고급 기능",
    items: [
      { title: "커스터마이징", href: "/docs/advanced/customization" },
      { title: "플러그인", href: "/docs/advanced/plugins" },
      { title: "성능 최적화", href: "/docs/advanced/performance" },
    ]
  }
];

interface DocsSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  searchQuery: string;
}

export function DocsSidebar({ isOpen, onClose, searchQuery }: DocsSidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>(['시작하기', '가이드']);

  const filteredNavigation = useMemo(() => {
    if (!searchQuery) return navigation;
    
    return navigation.map(section => ({
      ...section,
      items: section.items?.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        section.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(section => section.items && section.items.length > 0);
  }, [searchQuery]);

  const toggleExpanded = (title: string) => {
    setExpandedItems(prev =>
      prev.includes(title)
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const NavItemComponent = ({ item, level = 0 }: { item: NavItem; level?: number }) => {
    const isExpanded = expandedItems.includes(item.title);
    const hasItems = item.items && item.items.length > 0;
    const isActive = item.href === pathname;

    if (hasItems) {
      return (
        <div>
          <button
            onClick={() => toggleExpanded(item.title)}
            className={cn(
              "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors",
              level > 0 && "ml-4"
            )}
          >
            <Folder className="h-4 w-4 text-muted-foreground" />
            <span className="flex-1 text-left">{item.title}</span>
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          {isExpanded && (
            <div className="mt-1 space-y-1">
              {item.items.map((subItem) => (
                <NavItemComponent key={subItem.title} item={subItem} level={level + 1} />
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        href={item.href || '#'}
        onClick={onClose}
        className={cn(
          "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground transition-colors",
          level > 0 && "ml-6",
          isActive && "bg-accent text-accent-foreground font-medium"
        )}
      >
        <FileText className="h-4 w-4 text-muted-foreground" />
        {item.title}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-14 z-40 w-80 h-[calc(100vh-3.5rem)] border-r bg-background transition-transform duration-200 ease-in-out md:translate-x-0 md:sticky md:block",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="h-full overflow-y-auto p-4">
          <nav className="space-y-2">
            {filteredNavigation.map((item) => (
              <NavItemComponent key={item.title} item={item} />
            ))}
          </nav>
          
          {searchQuery && filteredNavigation.length === 0 && (
            <div className="text-center text-muted-foreground mt-8">
              <p>"{searchQuery}"에 대한 결과를 찾을 수 없습니다.</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}