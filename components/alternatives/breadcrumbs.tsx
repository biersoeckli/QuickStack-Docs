import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
          {index > 0 && (
            <ChevronRight className="size-3.5 text-muted-foreground/60" />
          )}
          {item.href ? (
            <Link
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
