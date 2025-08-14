"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DocsSidebar } from './DocsSidebar';
import { Minimap } from './Minimap';
import { Menu, Search, X } from 'lucide-react';

export function DocsLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex">
            <Link href="/docs" className="mr-6 flex items-center space-x-2">
              <div className="font-bold">📚 Docs</div>
            </Link>
          </div>
          
          <div className="flex flex-1 items-center space-x-2">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="문서 검색..."
                  className="pl-8 md:w-[300px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Link href="/">
              <Button variant="ghost" size="sm">
                홈으로
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <DocsSidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)}
          searchQuery={searchQuery}
        />

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="container max-w-none">
            <div className="flex">
              <div className="flex-1 xl:flex">
                <div className="flex-1 xl:flex">
                  <div className="py-6 px-4 md:px-6 lg:px-8 xl:flex-1 xl:py-8">
                    <div className="prose prose-slate dark:prose-invert">
                      {children}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Minimap */}
        <Minimap />
      </div>
    </div>
  );
}