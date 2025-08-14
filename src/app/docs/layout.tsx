import { DocsLayout } from '@/components/docs/DocsLayout';

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsLayout>{children}</DocsLayout>;
}

export const metadata = {
  title: 'Documentation',
  description: '개발 문서 및 가이드',
};