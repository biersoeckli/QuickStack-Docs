import { getGuidesTree } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout tree={getGuidesTree()} {...baseOptions()}>
      {children}
    </DocsLayout>
  );
}
