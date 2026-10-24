import { Check, Minus } from 'lucide-react';
import { glanceLabels, quickstackGlance, type Alternative } from '@/lib/alternatives';

export function GlanceTable({ alternative }: { alternative: Alternative }) {
  return (
    <>
      <div className="space-y-3 md:hidden">
        {glanceLabels.map(({ key, label }) => (
          <div
            key={key}
            className="rounded-2xl border border-border bg-card p-4"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {label}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-muted/40 p-3">
                <p className="mb-1.5 text-[11px] font-medium text-foreground">
                  {alternative.name}
                </p>
                <p className="text-[13px] leading-relaxed text-muted-foreground">
                  {alternative.glance[key]}
                </p>
              </div>
              <div className="rounded-lg bg-primary/[0.06] p-3">
                <p className="mb-1.5 text-[11px] font-medium text-foreground">
                  QuickStack
                </p>
                <p className="text-[13px] leading-relaxed text-foreground">
                  {quickstackGlance[key]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-2xl border border-border bg-card md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="w-44 px-5 py-3.5 font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-muted-foreground">
                  Dimension
                </th>
                <th className="px-5 py-3.5 font-medium text-foreground">
                  {alternative.name}
                </th>
                <th className="bg-primary/[0.04] px-5 py-3.5 font-medium text-foreground">
                  QuickStack
                </th>
              </tr>
            </thead>
            <tbody>
              {glanceLabels.map(({ key, label }) => (
                <tr key={key} className="border-b border-border last:border-b-0">
                  <th className="px-5 py-4 align-top font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-muted-foreground">
                    {label}
                  </th>
                  <td className="px-5 py-4 align-top text-muted-foreground">
                    {alternative.glance[key]}
                  </td>
                  <td className="bg-primary/[0.04] px-5 py-4 align-top text-foreground">
                    {quickstackGlance[key]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export function CheckList({
  items,
  tone = 'neutral',
}: {
  items: string[];
  tone?: 'neutral' | 'positive' | 'negative';
}) {
  const Icon = tone === 'negative' ? Minus : Check;
  const iconClass =
    tone === 'positive'
      ? 'text-emerald-600 dark:text-emerald-400'
      : tone === 'negative'
        ? 'text-muted-foreground'
        : 'text-foreground';

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
          <Icon className={`mt-0.5 size-4 shrink-0 ${iconClass}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
