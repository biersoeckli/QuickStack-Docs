import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Eyebrow, StatusDot } from '@/components/landing/shared';

export function InstallCta({
  title = 'Run it on your own server.',
  description = 'Free and open source. Install QuickStack in a few minutes and deploy your first app right after.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-20 md:py-24">
      <div className="flex flex-col gap-10 rounded-2xl border border-border bg-card px-8 py-12 md:flex-row md:items-center md:justify-between md:px-12">
        <div className="max-w-xl">
          <Eyebrow className="mb-4">
            <StatusDot className="text-emerald-500" pulse />
            Open source · Self-hosted · Free
          </Eyebrow>
          <h2 className="text-3xl font-semibold leading-[1.05] tracking-tighter text-foreground md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            {description}
          </p>
          <code className="mt-6 block overflow-x-auto rounded-lg border border-border bg-muted/40 px-3 py-2.5 font-mono text-xs text-foreground">
            curl -sfL https://get.quickstack.dev/setup.sh | sh -
          </code>
        </div>

        <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
          <Link
            href="/docs/tutorials/installation"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-background transition-colors hover:bg-primary/85"
          >
            Install QuickStack
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/docs"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Read the docs
          </Link>
        </div>
      </div>
    </section>
  );
}
