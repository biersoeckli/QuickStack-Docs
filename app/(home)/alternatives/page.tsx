import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Minus, Server, Cloud, Boxes } from 'lucide-react';
import { Eyebrow } from '@/components/landing/shared';
import { FooterSection } from '@/components/landing/footer-section';
import { AlternativeCard } from '@/components/alternatives/alternative-card';
import { AlternativeFaqAccordion } from '@/components/alternatives/faq';
import { InstallCta } from '@/components/alternatives/install-cta';
import {
  alternatives,
  managedAlternatives,
  selfHostedAlternatives,
  quickstackGlance,
  QUICKSTACK_UPDATED,
} from '@/lib/alternatives';

export const metadata: Metadata = {
  title: 'Alternatives to Vercel, Netlify, Railway, Coolify and More',
  description:
    'Compare QuickStack with managed clouds and self-hosted PaaS tools. Ten honest comparisons of pricing, deployment model, databases, scaling, and data ownership.',
  alternates: { canonical: '/alternatives' },
  keywords: [
    'vercel alternative',
    'netlify alternative',
    'railway alternative',
    'render alternative',
    'heroku alternative',
    'coolify alternative',
    'dokploy alternative',
    'self-hosted paas',
    'open source paas',
  ],
  openGraph: {
    type: 'website',
    url: '/alternatives',
    title: 'Alternatives to Vercel, Netlify, Railway, Coolify and More',
    description:
      'Ten honest comparisons of managed clouds and self-hosted PaaS tools — pricing, orchestration, databases, scaling, and data ownership.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'QuickStack alternatives' }],
  },
};

const faqs = [
  {
    q: 'Are these comparisons neutral?',
    a: 'They are written by QuickStack, so they are not neutral. We try to make them useful by naming where each competitor is stronger and by linking to their official pricing and documentation.',
  },
  {
    q: 'How current are the prices?',
    a: `Each page shows a last-verified date. Prices and plan limits change; always confirm the current numbers on the vendor's website. This hub was last verified on ${QUICKSTACK_UPDATED}.`,
  },
  {
    q: 'Why these ten platforms?',
    a: 'They cover the managed clouds and self-hosted PaaS tools most often compared with QuickStack: five of each. Container managers and edge-only platforms are left out because they solve a different problem.',
  },
  {
    q: 'Can I migrate automatically?',
    a: 'No. Each comparison page outlines the manual steps. Applications usually redeploy from the same repository; databases and volumes are restored from dumps and backups.',
  },
  {
    q: 'Is QuickStack free?',
    a: 'Yes. QuickStack is free and open source under GPL-3.0. You pay for the servers you run it on, not for seats, nodes, or usage.',
  },
];

const decisionSteps = [
  {
    question: 'Do you want to run the server?',
    answer:
      'If not, stay with a managed cloud: Vercel, Netlify, Railway, Render, or Heroku. If yes, the next question is how you want to orchestrate it.',
    link: { label: 'See managed platforms', href: '#managed-platforms' },
  },
  {
    question: 'Do you deploy Docker Compose?',
    answer:
      'Coolify, Dokploy, CapRover, and Easypanel are Compose- or Swarm-first. QuickStack deploys apps and images, not Compose stacks.',
    link: { label: 'Compare Docker-based PaaS', href: '/alternatives/coolify' },
  },
  {
    question: 'Do you need multi-node storage?',
    answer:
      'QuickStack runs k3s with Longhorn replicated volumes and deny-by-default network policies. That is the main architectural difference to the Docker-based panels.',
    link: { label: 'How the architecture works', href: '/docs/concepts/architecture' },
  },
];

const notFor = [
  {
    title: 'Global edge and per-PR previews',
    body: 'Vercel and Netlify are better at this. QuickStack does not provide a global CDN or preview environments for every pull request.',
  },
  {
    title: 'Autoscaling and managed compliance',
    body: 'Render and Railway are better if you do not want to operate the platform at all, or need a managed SOC 2 or HIPAA story.',
  },
  {
    title: 'Compose-first workflows',
    body: 'Coolify and Dokploy deploy Compose stacks directly. QuickStack treats each service as an app connected through network policies.',
  },
];

export default function AlternativesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://quickstack.dev/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Alternatives',
            item: 'https://quickstack.dev/alternatives',
          },
        ],
      },
      {
        '@type': 'ItemList',
        name: 'QuickStack alternatives',
        itemListElement: alternatives.map((alternative, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: `QuickStack vs ${alternative.name}`,
          url: `https://quickstack.dev/alternatives/${alternative.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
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

      <section className="mx-auto w-full max-w-7xl px-4 pt-16 pb-14 md:pt-24 md:pb-20">
        <Eyebrow className="mb-4 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 font-semibold text-primary">
          Alternatives
        </Eyebrow>
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tighter text-foreground sm:text-5xl md:text-6xl">
          Compare QuickStack with the platforms you already know.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          A straight comparison of managed clouds and self-hosted PaaS tools —
          what each does well, what it costs, and when running QuickStack on your
          own server is the better fit.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/docs/tutorials/installation"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-background transition-colors hover:bg-primary/85"
          >
            Install QuickStack
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="#at-a-glance"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Jump to the table
          </Link>
        </div>

        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          10 comparisons · Last verified {QUICKSTACK_UPDATED} · No affiliate links
        </p>
      </section>

      <section id="managed-platforms" className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-10 md:py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow className="mb-4">
              <Cloud className="size-3.5" />
              Managed platforms
            </Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
              Fully managed clouds
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              You trade control and cost predictability for zero infrastructure
              work. Best when you never want to patch a server.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            {managedAlternatives.length} platforms
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {managedAlternatives.map((alternative) => (
            <AlternativeCard key={alternative.slug} alternative={alternative} />
          ))}

          <Link
            href="#at-a-glance"
            className="group flex h-full flex-col rounded-2xl border border-dashed border-border bg-muted/30 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">
                  Not sure yet?
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Managed vs self-hosted
                </p>
              </div>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Jump to the full table and compare all ten platforms on model,
              orchestration, pricing, and best fit.
            </p>
            <p className="mt-auto pt-4 font-mono text-[11px] text-muted-foreground">
              Open the table
            </p>
          </Link>
        </div>
      </section>

      <section id="self-hosted" className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-10 md:py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow className="mb-4">
              <Server className="size-3.5" />
              Self-hosted PaaS
            </Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
              Your servers, your rules
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              All five run on infrastructure you control. The difference is the
              orchestrator: Docker, Swarm, or Kubernetes.
            </p>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            5 alternatives + QuickStack
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {selfHostedAlternatives.map((alternative) => (
            <AlternativeCard key={alternative.slug} alternative={alternative} />
          ))}

          <Link
            href="/docs"
            className="group flex h-full flex-col rounded-2xl border border-primary/25 bg-primary/[0.05] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-medium tracking-tight text-foreground">
                  QuickStack
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                  Self-hosted · Kubernetes
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-primary transition-colors group-hover:text-foreground" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The platform this guide is about: k3s, Longhorn, and the full app
              lifecycle in one UI.
            </p>
            <div className="mt-5 border-t border-primary/20 pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Best for
              </p>
              <p className="mt-1.5 text-sm text-foreground">
                {quickstackGlance.bestFor}
              </p>
            </div>
            <p className="mt-auto pt-4 font-mono text-[11px] text-muted-foreground">
              Free and open source (GPL-3.0)
            </p>
          </Link>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 md:py-24">
          <div className="mb-10 max-w-2xl">
            <Eyebrow className="mb-4">
              <Boxes className="size-3.5" />
              Choose by situation
            </Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
              Three questions that narrow it down.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
            {decisionSteps.map((step, index) => (
              <div key={step.question} className="flex flex-col bg-card p-7">
                <span className="font-mono text-sm text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-medium text-foreground">
                  {step.question}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {step.answer}
                </p>
                <Link
                  href={step.link.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
                >
                  {step.link.label}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="at-a-glance" className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-20 md:py-24">
        <div className="mb-8 max-w-2xl">
          <Eyebrow className="mb-4">At a glance</Eyebrow>
          <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
            All ten, in one table.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
            The short version. Each detail page adds strengths, trade-offs, and a
            migration outline.
          </p>
        </div>

        <div className="space-y-3 md:hidden">
          {alternatives.map((alternative) => (
            <Link
              key={alternative.slug}
              href={`/alternatives/${alternative.slug}`}
              className="group block rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground/20"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-medium text-foreground">
                    {alternative.name}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    {alternative.model} · {alternative.orchestration}
                  </p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
              </div>
              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    Pricing
                  </dt>
                  <dd className="mt-1 text-sm text-muted-foreground">
                    {alternative.priceFrom}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    Best for
                  </dt>
                  <dd className="mt-1 text-sm text-foreground">
                    {alternative.glance.bestFor}
                  </dd>
                </div>
              </dl>
            </Link>
          ))}
        </div>

        <div className="hidden overflow-hidden rounded-2xl border border-border bg-card md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-5 py-3.5 font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-muted-foreground">
                    Platform
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-muted-foreground">
                    Model
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-muted-foreground">
                    Orchestration
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-muted-foreground">
                    Pricing
                  </th>
                  <th className="px-5 py-3.5 font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-muted-foreground">
                    Best for
                  </th>
                </tr>
              </thead>
              <tbody>
                {alternatives.map((alternative) => (
                  <tr
                    key={alternative.slug}
                    className="border-b border-border last:border-b-0"
                  >
                    <th className="px-5 py-4 align-top font-medium text-foreground">
                      <Link
                        href={`/alternatives/${alternative.slug}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {alternative.name}
                      </Link>
                    </th>
                    <td className="px-5 py-4 align-top text-muted-foreground">
                      {alternative.model}
                    </td>
                    <td className="px-5 py-4 align-top text-muted-foreground">
                      {alternative.orchestration}
                    </td>
                    <td className="px-5 py-4 align-top text-muted-foreground">
                      {alternative.priceFrom}
                    </td>
                    <td className="px-5 py-4 align-top text-muted-foreground">
                      {alternative.glance.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
          Prices in USD, excluding tax, verified {QUICKSTACK_UPDATED}. Plans and
          limits change — confirm on the vendor&apos;s site.
        </p>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-4 py-20 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <Eyebrow className="mb-4">Straight answer</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
              When QuickStack is not the answer.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A comparison is only useful if it says no sometimes. These are the
              cases where another platform is the better choice.
            </p>
          </div>

          <div className="grid gap-4 md:col-span-8">
            {notFor.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex items-start gap-3">
                  <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <div>
                    <h3 className="text-base font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-20 md:py-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow className="mb-4">FAQ</Eyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-tighter text-foreground md:text-4xl">
              Questions about the comparisons.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Something missing? Open an issue on GitHub — corrections are
              welcome.
            </p>
          </div>
          <div className="md:col-span-8">
            <AlternativeFaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <InstallCta />
      <FooterSection />
    </div>
  );
}
