import Link from 'next/link';
import { ArrowRight, Bot, CodeXml, EyeOff, ListChecks, MousePointer2, Plug, ShieldCheck, Terminal } from 'lucide-react';
import { Eyebrow, StatusDot } from './shared';

const highlights = [
  {
    icon: EyeOff,
    title: 'Secrets redacted by default',
    description: 'Environment variables, tokens, registry passwords and other secret fields stay out of MCP responses unless you opt in.',
  },
  {
    icon: ShieldCheck,
    title: 'Scoped access in read-only or read & write mode',
    description: 'Choose whether clients can only inspect QuickStack or also make changes. Every request is limited to the permissions of its REST API key.',
  },
];

const clients = [
  { name: 'Claude Code', icon: Terminal },
  { name: 'Codex', icon: Bot },
  { name: 'Cursor', icon: MousePointer2 },
  { name: 'VS Code', icon: CodeXml },
  { name: 'Any MCP client', icon: Plug },
];

export function McpSection() {
  return (
    <section
      aria-labelledby="mcp-server-heading"
      className="mx-auto w-full max-w-7xl px-4 py-24 md:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="max-w-xl">
          <Eyebrow className="mb-5">
            <Bot className="size-3.5" />
            MCP Server
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-primary">
              <StatusDot className="text-primary" pulse />
              Beta
            </span>
          </Eyebrow>
          <h2
            id="mcp-server-heading"
            className="text-4xl font-semibold leading-[1.02] tracking-tighter text-foreground md:text-5xl"
          >
            Your infrastructure, available to your AI tools.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            Connect your AI tools to QuickStack through the remote Model Context
            Protocol server and manage your infrastructure from your AI
            workflow.
          </p>

          <div className="mt-6">
            <p className="text-xs font-medium text-muted-foreground">Works with</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2" aria-label="Compatible MCP clients">
              {clients.map(({ name, icon: Icon }) => (
                <li key={name} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/docs/mcp-server"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
            >
              Explore the MCP Server docs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/docs/rest-api/overview"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
            >
              REST API overview
            </Link>
          </div>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex gap-4 p-5 sm:p-6">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ListChecks aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h3 className="font-medium text-foreground">Check app health and deploy from your editor</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Ask your coding agent to analyze the health of your staging
                apps and identify which ones need attention. With read &amp;
                write access, ask it to create and deploy an app from a Git
                repo, update an existing app’s configuration, or create and
                update apps & agent sandboxes.
              </p>
            </div>
          </div>
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex gap-4 p-5 sm:p-6">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
                <div>
                  <h3 className="font-medium text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
