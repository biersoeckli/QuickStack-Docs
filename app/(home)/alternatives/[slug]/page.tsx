import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Eyebrow } from '@/components/landing/shared';
import { FooterSection } from '@/components/landing/footer-section';
import { Breadcrumbs } from '@/components/alternatives/breadcrumbs';
import { GlanceTable, CheckList } from '@/components/alternatives/glance-table';
import { AlternativeFaqAccordion } from '@/components/alternatives/faq';
import { AlternativeCard } from '@/components/alternatives/alternative-card';
import { InstallCta } from '@/components/alternatives/install-cta';
import {
  alternatives,
  getAlternative,
  QUICKSTACK_UPDATED,
  type Alternative,
} from '@/lib/alternatives';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return alternatives.map((alternative) => ({ slug: alternative.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const alternative = getAlternative(slug);

  if (!alternative) {
    return {};
  }

  const title = `${alternative.name} Alternative: Self-Hosted PaaS with Kubernetes`;
  const description = `Looking for a ${alternative.name} alternative? Compare ${alternative.name} and QuickStack on pricing, deployment model, databases, scaling, and data ownership.`;

  return {
    title,
    description,
    alternates: { canonical: `/alternatives/${alternative.slug}` },
    keywords: [
      `${alternative.name} alternative`,
      `${alternative.name} alternatives`,
      `QuickStack vs ${alternative.name}`,
      `self-hosted ${alternative.name} alternative`,
    ],
    openGraph: {
      type: 'article',
      url: `/alternatives/${alternative.slug}`,
      title,
      description,
      images: [
        {
          url: `/og/alternatives/${alternative.slug}`,
          width: 1200,
          height: 630,
          alt: `QuickStack vs ${alternative.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/og/alternatives/${alternative.slug}`],
    },
  };
}

export default async function AlternativePage({ params }: PageProps) {
  const { slug } = await params;
  const alternative = getAlternative(slug);

  if (!alternative) {
    notFound();
  }

  const related = alternative.related
    .map((relatedSlug) => getAlternative(relatedSlug))
    .filter((item): item is Alternative => Boolean(item));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://quickstack.dev/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Alternatives',
            item: 'https://quickstack.dev/alternatives',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: alternative.name,
            item: `https://quickstack.dev/alternatives/${alternative.slug}`,
          },
        ],
      },
      {
        '@type': 'WebPage',
        name: `QuickStack vs ${alternative.name}`,
        url: `https://quickstack.dev/alternatives/${alternative.slug}`,
        dateModified: alternative.updated,
      },
      {
        '@type': 'FAQPage',
        mainEntity: alternative.faq.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col bg-neutral-50 dark:bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mx-auto w-full max-w-7xl px-4 pt-10 pb-12 md:pt-14 md:pb-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Alternatives', href: '/alternatives' },
            { label: alternative.name },
          ]}
        />

        <div className="mt-10 max-w-4xl">
          <Eyebrow className="mb-4 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 font-semibold text-primary">
            {alternative.eyebrow}
          </Eyebrow>

          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tighter text-foreground sm:text-5xl md:text-6xl">
            QuickStack vs {alternative.name}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {alternative.verdict}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {alternative.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground"
              >
                {chip}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/docs/tutorials/installation"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-background transition-colors hover:bg-primary/85"
            >
              Install QuickStack
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/docs/reference/comparison"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Read the full comparison
            </Link>
          </div>

          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Last verified {QUICKSTACK_UPDATED}
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-16 md:pb-20">
        <Eyebrow className="mb-4">At a glance</Eyebrow>
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {alternative.name} and QuickStack side by side.
        </h2>
        <GlanceTable alternative={alternative} />
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 md:py-20">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-7">
              <Eyebrow className="mb-4">Where {alternative.name} is strong</Eyebrow>
              <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground">
                Reasons to choose {alternative.name}
              </h2>
              <CheckList items={alternative.theirStrengths} />
            </div>

            <div className="rounded-2xl border border-primary/20 bg-primary/[0.04] p-7">
              <Eyebrow className="mb-4">Where QuickStack fits better</Eyebrow>
              <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground">
                Reasons to run it yourself
              </h2>
              <CheckList items={alternative.quickstackStrengths} tone="positive" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:py-20">
        <div className="mb-8 max-w-2xl">
          <Eyebrow className="mb-4">The decision</Eyebrow>
          <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
            Which one should you pick?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-7">
            <h3 className="text-lg font-medium text-foreground">
              Choose {alternative.name} if…
            </h3>
            <div className="mt-5">
              <CheckList items={alternative.chooseThem} />
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-600/20 bg-emerald-500/[0.04] p-7 dark:border-emerald-400/20">
            <h3 className="text-lg font-medium text-foreground">
              Choose QuickStack if…
            </h3>
            <div className="mt-5">
              <CheckList items={alternative.chooseQuickstack} tone="positive" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 md:py-20">
          <div className="mb-8 max-w-2xl">
            <Eyebrow className="mb-4">Migration</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
              Moving from {alternative.name}.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              No automatic importer. The realistic path is three steps, and data
              restore stays manual.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
            {alternative.migration.map((step, index) => (
              <div key={step.title} className="bg-card p-7">
                <span className="font-mono text-sm text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-medium text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow className="mb-4">FAQ</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
              {alternative.name} vs QuickStack, answered.
            </h2>
          </div>

          <div className="md:col-span-8">
            <AlternativeFaqAccordion items={alternative.faq} />

            <div className="mt-8 border-t border-border pt-6">
              <Eyebrow>Sources</Eyebrow>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {alternative.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                    >
                      {source.label}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
                Prices in USD, excluding tax, verified {QUICKSTACK_UPDATED}.
                Plans and limits change — confirm on the vendor&apos;s site.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 md:py-20">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow className="mb-4">Keep comparing</Eyebrow>
              <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
                Another platform, same format.
              </h2>
            </div>
            <Link
              href="/alternatives"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
            >
              All alternatives
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map((item) => (
              <AlternativeCard key={item.slug} alternative={item} />
            ))}
          </div>
        </div>
      </section>

      <InstallCta
        title="Run it on your own server."
        description={`Install QuickStack next to ${alternative.name} and deploy the same app from Git or a container image. Compare both before you switch.`}
      />
      <FooterSection />
    </div>
  );
}
