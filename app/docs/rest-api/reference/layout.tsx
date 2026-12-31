import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { getReferenceTree } from '@/lib/source';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DocsLayout tree={getReferenceTree()} {...baseOptions()}>{children}</DocsLayout>;
}
