import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Alternative } from '@/lib/alternatives';

export function AlternativeCard({ alternative }: { alternative: Alternative }) {
  return (
    <Link
      href={`/alternatives/${alternative.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium tracking-tight text-foreground">
            {alternative.name}
          </h3>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {alternative.model}
          </p>
        </div>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {alternative.tagline}
      </p>

      <div className="mt-5 border-t border-border pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Best for
        </p>
        <p className="mt-1.5 text-sm text-foreground">
          {alternative.glance.bestFor}
        </p>
      </div>

      <p className="mt-auto pt-4 font-mono text-[11px] text-muted-foreground">
        {alternative.priceFrom}
      </p>
    </Link>
  );
}
