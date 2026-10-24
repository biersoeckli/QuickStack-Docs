import { notFound } from 'next/navigation';
import { ImageResponse } from '@takumi-rs/image-response';
import { generate as DefaultImage } from 'fumadocs-ui/og/takumi';
import { alternatives, getAlternative } from '@/lib/alternatives';

export const revalidate = false;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const alternative = getAlternative(slug);

  if (!alternative) notFound();

  return new ImageResponse(
    <DefaultImage
      title={`QuickStack vs ${alternative.name}`}
      description={alternative.tagline}
      site="QuickStack"
    />,
    {
      width: 1200,
      height: 630,
      format: 'webp',
    },
  );
}

export function generateStaticParams() {
  return alternatives.map((alternative) => ({ slug: alternative.slug }));
}
