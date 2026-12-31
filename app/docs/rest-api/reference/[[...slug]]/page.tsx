import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { OpenAPIPage } from '@/components/api-page';
import { getPageImage, source } from '@/lib/source';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';

type Props = { params: Promise<{ slug?: string[] }> };

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!slug?.length) {
    return (
      <DocsPage>
        <DocsTitle>REST API Reference</DocsTitle>
        <DocsDescription>Explore the endpoints available in the QuickStack REST API.</DocsDescription>
        <DocsBody>
          <p>Choose an operation from the navigation to view its parameters, request body, and responses.</p>
          <p>Start with the <Link href="/docs/rest-api/overview">REST API overview</Link>, learn about <Link href="/docs/rest-api/authentication">authentication</Link>, or use the <Link href="/docs/rest-api/javascript-typescript-sdk">JavaScript and TypeScript SDK</Link>.</p>
        </DocsBody>
      </DocsPage>
    );
  }

  const page = source.getPage(['rest-api', 'reference', ...slug]);
  if (!page || page.data.type !== 'openapi') notFound();
  return (
    <DocsPage full>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsBody><OpenAPIPage {...page.data.getOpenAPIPageProps()} /></DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return [
    { slug: [] },
    ...source.getPages().filter((page) => page.data.type === 'openapi')
      .map((page) => ({ slug: page.slugs.slice(2) })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!slug?.length) return { title: 'REST API Reference', description: 'QuickStack REST API endpoints.' };
  const page = source.getPage(['rest-api', 'reference', ...slug]);
  if (!page || page.data.type !== 'openapi') notFound();
  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: { images: [{ url: getPageImage(page).url, width: 1200, height: 630, alt: page.data.title }] },
  };
}
