export type AlternativeCategory = 'managed' | 'self-hosted';

export interface AlternativeSource {
  label: string;
  url: string;
}

export interface AlternativeFaq {
  q: string;
  a: string;
}

export interface AlternativeStep {
  title: string;
  body: string;
}

export interface Alternative {
  slug: string;
  name: string;
  category: AlternativeCategory;
  model: string;
  orchestration: string;
  tagline: string;
  eyebrow: string;
  verdict: string;
  chips: string[];
  priceFrom: string;
  glance: {
    where: string;
    stack: string;
    pricing: string;
    data: string;
    scaling: string;
    bestFor: string;
  };
  theirStrengths: string[];
  quickstackStrengths: string[];
  chooseThem: string[];
  chooseQuickstack: string[];
  migration: AlternativeStep[];
  faq: AlternativeFaq[];
  related: string[];
  sources: AlternativeSource[];
  updated: string;
}

export const QUICKSTACK_UPDATED = '24 October 2026';

export const quickstackGlance = {
  where: 'Your own Linux server(s) — a single node or a k3s cluster',
  stack: 'k3s (Kubernetes), Traefik, Longhorn, BuildKit, Railpack',
  pricing: 'Free and open source (GPL-3.0); you pay for servers only',
  data: 'Postgres, MySQL, MariaDB, MongoDB, Redis; persistent volumes; S3 backups',
  scaling: 'Manual replicas and resource limits; add worker nodes; no autoscaling',
  bestFor: 'Teams that want Kubernetes-grade operations without managing Kubernetes',
};

export const glanceLabels = [
  { key: 'where', label: 'Where it runs' },
  { key: 'stack', label: 'Under the hood' },
  { key: 'pricing', label: 'Pricing' },
  { key: 'data', label: 'Databases & storage' },
  { key: 'scaling', label: 'Scaling' },
  { key: 'bestFor', label: 'Best for' },
] as const;

export const alternatives: Alternative[] = [
  {
    slug: 'vercel',
    name: 'Vercel',
    category: 'managed',
    model: 'Managed cloud',
    orchestration: 'Serverless & edge',
    tagline: 'The frontend cloud for Next.js — serverless, edge, and a global CDN.',
    eyebrow: 'Alternative to Vercel',
    verdict:
      'Vercel is the stronger choice for global frontend delivery, preview deployments, and a Next.js-first workflow. QuickStack is the better fit when your app needs long-running containers, its own database, and a bill that does not change with traffic.',
    chips: ['Managed cloud', 'Serverless & edge', 'From $20/user/mo + usage'],
    priceFrom: 'Free Hobby · Pro from $20/user/mo + usage',
    glance: {
      where: `Vercel's global cloud (SaaS only; no self-hosting)`,
      stack: 'Serverless and edge functions, managed CDN, no persistent containers',
      pricing: 'Hobby free (non-commercial), Pro $20/user/mo plus usage, Enterprise custom',
      data: 'Blob storage and marketplace integrations; no managed Postgres or persistent volumes',
      scaling: `Automatic per-request scaling across Vercel's edge network`,
      bestFor: 'Next.js and frontend teams that want zero infrastructure work',
    },
    theirStrengths: [
      'Best-in-class Next.js support, edge network, and Core Web Vitals tooling.',
      'Preview deployments, instant rollbacks, and per-branch URLs are first-class.',
      'WAF, analytics, observability, and a large integration marketplace are built in.',
    ],
    quickstackStrengths: [
      'Long-running containers and workers instead of short-lived functions.',
      'Managed Postgres, MySQL, MariaDB, MongoDB, and Redis run next to your app.',
      'A fixed server bill instead of per-seat, per-request, and bandwidth pricing.',
      'Apps, volumes, backups, and logs stay on infrastructure you control.',
    ],
    chooseThem: [
      'Your product is Next.js-first and you want the tightest possible integration.',
      'You need a global edge/CDN and preview URLs for every pull request.',
      'You do not want to operate servers, updates, or backups.',
    ],
    chooseQuickstack: [
      'You need persistent containers, background workers, or WebSockets.',
      'Your app depends on a database and persistent disk storage.',
      'You want predictable costs and data residency on your own hardware.',
    ],
    migration: [
      {
        title: 'Audit runtime assumptions',
        body: 'Check function duration, cron jobs, and storage. Anything that runs longer than a request or writes to disk needs a container.',
      },
      {
        title: 'Move data and environment',
        body: 'Provision Postgres or Redis in QuickStack, import your data, and copy environment variables. Point DNS at your server.',
      },
      {
        title: 'Recreate the pipeline',
        body: 'Connect the same Git repository, pick the framework preset or a Dockerfile, and enable webhook auto-deploy.',
      },
    ],
    faq: [
      {
        q: 'Is QuickStack a drop-in replacement for Vercel?',
        a: `No. Vercel runs serverless and edge functions; QuickStack runs long-running containers on Kubernetes. Static sites work, but Next.js features that depend on Vercel's runtime need adjustment.`,
      },
      {
        q: 'Can I keep my Vercel preview workflow?',
        a: `Not natively. QuickStack does not create per-pull-request environments. You can run a staging app and redeploy it from a branch, but Vercel's preview model is more automated.`,
      },
      {
        q: 'How does pricing compare?',
        a: 'Vercel charges per seat plus usage for functions, bandwidth, and requests. QuickStack is free; your cost is the server you rent, regardless of traffic.',
      },
      {
        q: 'Does QuickStack support custom domains and HTTPS?',
        a: `Yes. Add a domain to an app and QuickStack provisions a Let's Encrypt certificate through Traefik automatically.`,
      },
    ],
    related: ['netlify', 'railway', 'coolify'],
    sources: [
      { label: 'Vercel pricing', url: 'https://vercel.com/pricing' },
      { label: 'Vercel Hobby plan', url: 'https://vercel.com/docs/plans/hobby' },
    ],
    updated: '2026-10-24',
  },
  {
    slug: 'netlify',
    name: 'Netlify',
    category: 'managed',
    model: 'Managed cloud',
    orchestration: 'Static, functions & edge',
    tagline: 'The static and JAMstack cloud with functions, edge, forms, and deploy previews.',
    eyebrow: 'Alternative to Netlify',
    verdict:
      'Netlify is hard to beat for static sites, marketing pages, and frontend workflows that lean on deploy previews and built-in forms. QuickStack makes more sense once the app needs a database, background jobs, or a backend that runs longer than a request.',
    chips: ['Managed cloud', 'Static, functions & edge', 'Free · Pro $20/mo'],
    priceFrom: 'Free · Personal $9/mo · Pro $20/mo',
    glance: {
      where: `Netlify's global edge network`,
      stack: 'Static hosting, serverless and edge functions, managed build pipeline',
      pricing:
        'Free (300 credits), Personal $9/mo, Pro $20/mo, Enterprise custom; credits meter builds, bandwidth, and compute',
      data: 'Netlify Database and Blob storage; no persistent server volumes',
      scaling: 'Automatic global distribution; functions scale per request',
      bestFor: 'Static sites, JAMstack apps, and frontend teams shipping marketing pages',
    },
    theirStrengths: [
      'Deploy previews, branch deploys, and rollbacks are simple and reliable.',
      'Forms, identity, and edge functions cover common frontend needs without extra services.',
      'A global CDN with very little configuration.',
    ],
    quickstackStrengths: [
      'Run stateful apps, workers, and WebSockets, not just request/response functions.',
      'Provision Postgres, MySQL, MariaDB, MongoDB, or Redis next to your app.',
      'No credit meter: one server bill, no per-build or bandwidth surprises.',
      'Keep code, data, and backups in your own environment.',
    ],
    chooseThem: [
      'Your site is mostly static or built with a JAMstack framework.',
      'You rely on deploy previews, forms, or Netlify Identity.',
      'You want a global CDN without managing infrastructure.',
    ],
    chooseQuickstack: [
      'Your backend needs persistent processes or a database.',
      'You want to avoid credit-based billing and vendor lock-in.',
      'You need private networking and data residency.',
    ],
    migration: [
      {
        title: 'Separate static from stateful',
        body: `Static output can be served by QuickStack's framework presets. Anything using Netlify Functions, Forms, or Identity needs a real service.`,
      },
      {
        title: 'Replace platform primitives',
        body: 'Swap Netlify Database and Blob for Postgres and volumes; replace Forms with your own endpoint or a small app.',
      },
      {
        title: 'Connect the repo and DNS',
        body: 'Point QuickStack at the repository, choose the framework preset, deploy, then move the domain and certificate.',
      },
    ],
    faq: [
      {
        q: 'Can QuickStack host a static site?',
        a: 'Yes. The React, Angular, and Astro presets build to a static output directory that QuickStack serves directly.',
      },
      {
        q: 'Do Netlify Functions run on QuickStack?',
        a: `Not as-is. Rewrite them as routes in your app or as a small container. QuickStack runs containers, not Netlify's function runtime.`,
      },
      {
        q: 'What about forms and identity?',
        a: 'Netlify Forms and Identity are platform features. On QuickStack you would use your own auth (SSO/OIDC) and a form endpoint or third-party service.',
      },
      {
        q: 'Is there a free tier?',
        a: 'QuickStack itself is free and open source. You still pay for the server it runs on.',
      },
    ],
    related: ['vercel', 'railway', 'coolify'],
    sources: [
      { label: 'Netlify pricing', url: 'https://www.netlify.com/pricing/' },
      { label: 'Netlify platform', url: 'https://www.netlify.com/platform/' },
    ],
    updated: '2026-10-24',
  },
  {
    slug: 'railway',
    name: 'Railway',
    category: 'managed',
    model: 'Managed cloud',
    orchestration: 'Containers & VMs',
    tagline: 'Container PaaS with per-second billing, templates, and excellent developer experience.',
    eyebrow: 'Alternative to Railway',
    verdict:
      'Railway is faster to try and easier to live with if you do not want to operate infrastructure. QuickStack is the better fit when you want a fixed bill, a Kubernetes-based multi-node cluster, and full ownership of data and backups.',
    chips: ['Managed cloud', 'Containers & VMs', 'From $5/mo + usage'],
    priceFrom: 'Free $1 credit · Hobby $5/mo · Pro $20/mo + usage',
    glance: {
      where: `Railway's managed cloud across multiple regions`,
      stack: 'Containers and VMs, Nixpacks or Dockerfile, managed databases',
      pricing:
        'Free $1/month usage, Hobby $5, Pro $20 (unlimited seats), plus per-second CPU/RAM/disk and egress',
      data: 'Managed Postgres, Redis, MongoDB, ClickHouse; volumes and object storage',
      scaling: 'Horizontal replicas, vertical autoscaling, multi-region',
      bestFor: 'Developers who want fast deploys and usage-based infrastructure without ops',
    },
    theirStrengths: [
      'Very fast from repo to running app, with a clean UI and CLI.',
      'Per-second billing and a broad template catalog keep small projects cheap.',
      'Multi-region deploys, private networking, and managed databases are built in.',
    ],
    quickstackStrengths: [
      'A predictable server bill instead of a usage curve that follows traffic.',
      'Real Kubernetes primitives: rolling updates, probes, network policies, Longhorn.',
      'Data, volumes, and S3 backups stay in your own environment.',
      'No per-seat pricing as the team grows.',
    ],
    chooseThem: [
      'You want the fastest possible path from repo to URL.',
      'Your usage is spiky and you prefer paying only for what you use.',
      'You do not want to patch, back up, or monitor the host.',
    ],
    chooseQuickstack: [
      'You need multi-node resilience and replicated storage.',
      'You want cost predictability for always-on workloads.',
      'You have data residency or compliance requirements.',
    ],
    migration: [
      {
        title: 'Map services and volumes',
        body: 'List every Railway service, its database, and any volume. These become apps and database templates in a QuickStack project.',
      },
      {
        title: 'Export data',
        body: 'Dump Postgres and Redis, create the database templates in QuickStack, and restore the dumps.',
      },
      {
        title: 'Deploy and cut over',
        body: 'Connect the Git repos or images, set environment variables, deploy, then switch DNS.',
      },
    ],
    faq: [
      {
        q: 'Is QuickStack cheaper than Railway?',
        a: `For always-on workloads, usually yes: you pay for the server, not per-second CPU and RAM. For tiny or intermittent apps, Railway's usage pricing can be cheaper.`,
      },
      {
        q: 'Can I use Railway templates on QuickStack?',
        a: 'Not directly. QuickStack has its own curated app and database templates; a Railway template needs to be recreated as an app or Docker image.',
      },
      {
        q: 'Does QuickStack support multiple regions?',
        a: 'Not in the CDN sense. You can run clusters in different locations, but QuickStack does not provide global anycast or edge routing.',
      },
      {
        q: 'How do I move a database?',
        a: 'Dump it from Railway, deploy the matching database template in QuickStack, and restore the dump. Update the connection string in your app.',
      },
    ],
    related: ['render', 'heroku', 'coolify'],
    sources: [
      { label: 'Railway pricing', url: 'https://railway.com/pricing' },
      { label: 'Railway plans', url: 'https://docs.railway.com/reference/pricing/plans' },
      { label: 'Railway features', url: 'https://railway.com/features' },
    ],
    updated: '2026-10-24',
  },
  {
    slug: 'render',
    name: 'Render',
    category: 'managed',
    model: 'Managed cloud',
    orchestration: 'Containers & native runtimes',
    tagline: 'A managed Heroku-style platform with autoscaling, private networking, and managed databases.',
    eyebrow: 'Alternative to Render',
    verdict:
      'Render is the safer choice for teams that want managed autoscaling, compliance, and someone else to run the platform. QuickStack is better when you want the same building blocks on your own hardware without platform fees or vendor lock-in.',
    chips: ['Managed cloud', 'Containers & native runtimes', 'From $25/mo + compute'],
    priceFrom: 'Hobby free + compute · Pro $25/mo + compute',
    glance: {
      where: `Render's managed cloud in multiple regions`,
      stack: 'Containers and native runtimes, managed Postgres and Key Value',
      pricing: 'Hobby free plus compute, Pro $25/mo, Scale $499/mo, plus instance costs',
      data: 'Managed Postgres with point-in-time recovery, Key Value, persistent disks',
      scaling: 'Horizontal autoscaling (Pro+), multi-region, health checks',
      bestFor: 'Production teams that want managed infrastructure with compliance features',
    },
    theirStrengths: [
      'Autoscaling, zero-downtime deploys, and managed Postgres with point-in-time recovery.',
      'Native runtimes alongside Docker, plus cron jobs, workers, and workflows.',
      'Compliance and governance features such as SSO, audit logs, and SOC 2.',
    ],
    quickstackStrengths: [
      'No platform fee on top of compute; you pay for servers only.',
      'Kubernetes portability and standard container images instead of proprietary services.',
      'Deny-by-default network policies and replicated Longhorn storage on multi-node clusters.',
      'Full control over backups, retention, and where data lives.',
    ],
    chooseThem: [
      'You need autoscaling and HA without operating the platform.',
      'Compliance, SSO/SCIM, and audit logs are hard requirements.',
      'You want managed Postgres with point-in-time recovery and a support contract.',
    ],
    chooseQuickstack: [
      'You want to avoid the Pro or Scale platform fee.',
      'You need Kubernetes-level isolation and multi-node storage.',
      'You are comfortable owning updates, monitoring, and backups.',
    ],
    migration: [
      {
        title: 'Inventory services',
        body: 'List web services, workers, cron jobs, and disks. QuickStack covers apps, replicas, and scheduled tasks; workers usually become separate apps.',
      },
      {
        title: 'Move managed data',
        body: 'Dump Render Postgres and Key Value, restore into QuickStack database templates, and copy disk contents into volumes.',
      },
      {
        title: 'Rebuild deploys',
        body: 'Connect the repo, choose a framework preset or Dockerfile, set health checks and environment variables, then deploy.',
      },
    ],
    faq: [
      {
        q: 'Does QuickStack autoscale?',
        a: 'No. You set a replica count and resource limits manually. Autoscaling is one of the clearest reasons to stay with Render.',
      },
      {
        q: 'Can I run cron jobs?',
        a: 'Yes. QuickStack supports scheduled tasks and pre-deployment backups; long-running workers run as normal apps.',
      },
      {
        q: 'Is QuickStack compliant?',
        a: 'QuickStack is self-hosted software, so compliance depends on your infrastructure and processes. Render provides SOC 2 and HIPAA options as a managed service.',
      },
      {
        q: 'How does the cost compare?',
        a: 'Render adds a platform fee plus compute. QuickStack is free; the cost is the server and your operational time.',
      },
    ],
    related: ['railway', 'heroku', 'dokploy'],
    sources: [{ label: 'Render pricing', url: 'https://render.com/pricing' }],
    updated: '2026-10-24',
  },
  {
    slug: 'heroku',
    name: 'Heroku',
    category: 'managed',
    model: 'Managed cloud',
    orchestration: 'Dynos & buildpacks',
    tagline: 'The original buildpack PaaS — stable, but now in sustaining engineering.',
    eyebrow: 'Alternative to Heroku',
    verdict:
      'Heroku remains a sensible home for existing apps, especially around Salesforce. For anything new, QuickStack offers a modern Kubernetes base, predictable costs, and a platform that is still actively developed.',
    chips: ['Managed cloud', 'Dynos & buildpacks', 'From $5/dyno/mo'],
    priceFrom: 'Eco $5/dyno/mo · Basic $7 · Standard $25',
    glance: {
      where: `Heroku's managed cloud (Salesforce)`,
      stack: 'Dynos, buildpacks or Docker, add-ons marketplace',
      pricing:
        'Per dyno: Eco $5, Basic $7, Standard-1X $25, Performance from $250; data add-ons extra',
      data: 'Heroku Postgres, Key-Value Store, Kafka; Private Spaces on higher tiers',
      scaling: 'Manual dyno scaling; autoscaling only on Performance dynos',
      bestFor: 'Existing Heroku apps and teams standardized on Salesforce',
    },
    theirStrengths: [
      'Mature buildpack support and a huge add-on ecosystem.',
      'Pipelines, review apps, and Private Spaces are well understood.',
      'Tight Salesforce integration and enterprise contract options.',
    ],
    quickstackStrengths: [
      'Actively developed platform instead of a sustaining-engineering mode.',
      'Modern Kubernetes runtime with rolling updates, probes, and network policies.',
      'No per-dyno pricing; add capacity by adding a server.',
      'Self-hosted data and backups, with no add-on markup.',
    ],
    chooseThem: [
      'You run an existing Heroku app and migration risk outweighs the benefits.',
      'You depend on Salesforce-integrated add-ons or Private Spaces.',
      'You have an enterprise agreement and want vendor support.',
    ],
    chooseQuickstack: [
      'You are starting a new project and want a maintained platform.',
      'You want to leave per-dyno pricing behind.',
      'You need data residency or self-hosted databases.',
    ],
    migration: [
      {
        title: 'Export the app',
        body: 'Heroku apps are standard containers or buildpacks. Confirm the Procfile and buildpack, or add a Dockerfile for a reproducible build.',
      },
      {
        title: 'Move data',
        body: 'Dump Heroku Postgres and Redis, create matching databases in QuickStack, and restore. Recreate add-ons as apps or managed services.',
      },
      {
        title: 'Cut over',
        body: 'Deploy from the same repo, set config vars, verify the release, then repoint DNS.',
      },
    ],
    faq: [
      {
        q: 'Is Heroku shutting down?',
        a: 'No. In February 2026 Heroku announced a sustaining engineering model: the platform keeps running, but new feature development and new Enterprise contracts stop.',
      },
      {
        q: 'Can I reuse my Procfile?',
        a: `Yes, if you use a compatible builder. QuickStack's Railpack and Dockerfile builds can run the same process; you may need to set the start command explicitly.`,
      },
      {
        q: 'What happens to add-ons?',
        a: 'Add-ons are Heroku-specific. Replace them with self-hosted apps (for example Redis, MinIO, or a monitoring stack) or external SaaS.',
      },
      {
        q: 'How much can I save?',
        a: 'It depends on dyno count and add-ons. QuickStack replaces per-dyno fees with a fixed server cost, but you take on operations.',
      },
    ],
    related: ['render', 'railway', 'dokku'],
    sources: [
      { label: 'Heroku pricing', url: 'https://www.heroku.com/pricing' },
      { label: 'Heroku platform', url: 'https://www.heroku.com/platform/' },
      {
        label: 'Heroku sustaining engineering announcement',
        url: 'https://www.heroku.com/blog/an-update-on-heroku/',
      },
    ],
    updated: '2026-10-24',
  },
  {
    slug: 'coolify',
    name: 'Coolify',
    category: 'self-hosted',
    model: 'Self-hosted',
    orchestration: 'Docker over SSH',
    tagline: 'The most popular open-source Vercel alternative: Docker deploys on your own servers.',
    eyebrow: 'Alternative to Coolify',
    verdict:
      'Coolify is the better choice if you want the widest one-click catalog and the largest self-hosting community. QuickStack is the better fit when you want a real Kubernetes cluster with replicated storage and deny-by-default networking.',
    chips: ['Self-hosted', 'Docker over SSH', 'Free (Apache-2.0)'],
    priceFrom: 'Self-hosted free · Cloud from $5/mo',
    glance: {
      where: 'Your own servers, connected over SSH',
      stack: 'Docker and Docker Compose, Traefik, no Kubernetes',
      pricing:
        'Self-hosted free with all features (Apache-2.0); Coolify Cloud from $5/mo plus $3/server',
      data: 'One-click databases and 360+ services; S3 backups; host volumes',
      scaling: 'Multiple independent Docker servers; manual replicas; no cluster scheduler',
      bestFor: 'Self-hosters who want the largest catalog and a familiar Vercel-like workflow',
    },
    theirStrengths: [
      '360+ one-click services and a very active community.',
      'Broad Git, Dockerfile, Compose, and preview-deployment support.',
      'Fast to install and easy to understand for solo developers.',
    ],
    quickstackStrengths: [
      'A real k3s cluster: scheduling, rolling updates, probes, and worker nodes.',
      'Longhorn replicated storage on multi-node clusters and deny-by-default network policies.',
      'A single control plane for apps, databases, backups, and team access with a stable 1.0 release.',
      'Deployments go through the Kubernetes API, not per-host SSH.',
    ],
    chooseThem: [
      'You want the biggest service catalog and the largest community.',
      'You deploy mostly Docker Compose stacks and want to keep doing that.',
      'You prefer a lightweight Docker setup over Kubernetes concepts.',
    ],
    chooseQuickstack: [
      'You need multi-node resilience and replicated volumes.',
      'You want Kubernetes-grade isolation without writing manifests.',
      'You value a smaller, more opinionated platform surface.',
    ],
    migration: [
      {
        title: 'Export Compose and data',
        body: 'Coolify apps are Docker or Compose definitions. Note images, environment variables, volumes, and domains; dump databases.',
      },
      {
        title: 'Recreate as apps',
        body: 'Deploy each service as a QuickStack app (image or Git). Databases use the native templates; volumes are recreated and restored.',
      },
      {
        title: 'Rebuild networking',
        body: `Replace Coolify's proxy wiring with QuickStack connections, then move DNS and certificates.`,
      },
    ],
    faq: [
      {
        q: 'Can I import a Coolify backup?',
        a: 'No. There is no direct migration path. You recreate projects, apps, and databases, then restore data from dumps.',
      },
      {
        q: 'Does QuickStack support Docker Compose?',
        a: 'Not as a deployment format. A multi-service Compose stack becomes several QuickStack apps connected through network policies.',
      },
      {
        q: 'Which is better for a single VPS?',
        a: `Coolify is simpler for a single Docker host. QuickStack's advantage appears when you add nodes, need replicated storage, or want Kubernetes primitives.`,
      },
      {
        q: 'Is Coolify really free?',
        a: 'Yes, the self-hosted edition is free and open source under Apache-2.0. Coolify Cloud is the paid option.',
      },
    ],
    related: ['dokploy', 'caprover', 'easypanel'],
    sources: [
      { label: 'Coolify', url: 'https://coolify.io/' },
      { label: 'Coolify pricing', url: 'https://coolify.io/pricing' },
    ],
    updated: '2026-10-24',
  },
  {
    slug: 'dokploy',
    name: 'Dokploy',
    category: 'self-hosted',
    model: 'Self-hosted',
    orchestration: 'Docker Swarm',
    tagline: 'A modern Docker Swarm PaaS with Compose support and a polished UI.',
    eyebrow: 'Alternative to Dokploy',
    verdict:
      'Dokploy is a strong pick if you like Docker Compose and want multi-node Swarm without Kubernetes. QuickStack is more mature as a platform and gives you Kubernetes primitives, replicated storage, and a clear open-source license.',
    chips: ['Self-hosted', 'Docker Swarm', 'Free core (Apache-2.0)'],
    priceFrom: 'Self-hosted core free · Cloud from ~$4.50/server/mo',
    glance: {
      where: 'Your own servers, orchestrated with Docker Swarm',
      stack: 'Docker Swarm, Traefik, Compose and Nixpacks builds',
      pricing:
        'Self-hosted core free (Apache-2.0); paid cloud and enterprise; /proprietary code under a separate license',
      data: 'Postgres, MySQL, MongoDB, MariaDB, libSQL, Redis; S3 backups',
      scaling: 'Multi-node Swarm; manual replicas; no Kubernetes scheduler',
      bestFor: 'Teams that want a modern UI and Compose workflows without Kubernetes',
    },
    theirStrengths: [
      'Clean, fast UI and a very smooth Compose-based workflow.',
      'Multi-node deployments through Swarm without Kubernetes complexity.',
      'Frequent releases and a growing community.',
    ],
    quickstackStrengths: [
      'A stable 1.0 release instead of a pre-1.0 platform.',
      'Kubernetes scheduling, rolling updates, probes, and network policies.',
      'Longhorn replicated storage for multi-node clusters.',
      'A fully open-source GPL-3.0 core with no proprietary directory.',
    ],
    chooseThem: [
      'You want Docker Compose as the primary deployment format.',
      'Docker Swarm is already familiar to your team.',
      'You prefer a fast-moving, pre-1.0 product.',
    ],
    chooseQuickstack: [
      'You need Kubernetes primitives and replicated storage.',
      'You want a stable platform contract and a clear license.',
      'You need deny-by-default networking between projects.',
    ],
    migration: [
      {
        title: 'Capture Compose files',
        body: 'Export each Dokploy Compose stack, including environment variables, volumes, and domains.',
      },
      {
        title: 'Split into apps',
        body: 'Create one QuickStack app per service and connect them with network policies. Move databases to native templates.',
      },
      {
        title: 'Restore and switch',
        body: 'Restore database dumps into volumes, deploy, verify, then move DNS.',
      },
    ],
    faq: [
      {
        q: 'Is Dokploy open source?',
        a: `The core is Apache-2.0, but code under /proprietary is covered by a separate license. QuickStack's core is GPL-3.0.`,
      },
      {
        q: 'Does QuickStack support Swarm?',
        a: 'No. QuickStack uses k3s. Swarm concepts such as services and stacks do not map one-to-one.',
      },
      {
        q: 'Which handles Compose better?',
        a: 'Dokploy, clearly. QuickStack treats each service as an app rather than deploying a Compose file.',
      },
      {
        q: 'Is Dokploy production-ready?',
        a: 'It is widely used, but it is still pre-1.0. QuickStack has reached 1.0.0, which reduces interface churn.',
      },
    ],
    related: ['coolify', 'caprover', 'easypanel'],
    sources: [
      { label: 'Dokploy pricing', url: 'https://dokploy.com/pricing' },
      { label: 'Dokploy repository', url: 'https://github.com/Dokploy/dokploy' },
      {
        label: 'Dokploy license',
        url: 'https://github.com/Dokploy/dokploy/blob/canary/LICENSE.MD',
      },
    ],
    updated: '2026-10-24',
  },
  {
    slug: 'caprover',
    name: 'CapRover',
    category: 'self-hosted',
    model: 'Self-hosted',
    orchestration: 'Docker Swarm',
    tagline: 'A battle-tested Docker Swarm PaaS that has been around since 2017.',
    eyebrow: 'Alternative to CapRover',
    verdict:
      'CapRover is a reliable, no-nonsense choice for simple Swarm deployments. QuickStack adds modern operations — backups, SSO, monitoring, database tools, and Kubernetes — without giving up the self-hosted model.',
    chips: ['Self-hosted', 'Docker Swarm', 'Free (Apache-2.0)'],
    priceFrom: 'Free (Apache-2.0)',
    glance: {
      where: 'Your own servers, orchestrated with Docker Swarm',
      stack: 'Docker Swarm, nginx, one-click apps',
      pricing: 'Free and open source (Apache-2.0); no license fee',
      data: 'One-click databases and persistent directories; the system backup excludes volumes and database data',
      scaling: 'Multi-node Swarm; manual scaling',
      bestFor: 'Simple, stable deployments on a small Swarm cluster',
    },
    theirStrengths: [
      'Mature and predictable after years in production.',
      'Simple mental model: Docker, nginx, and one-click apps.',
      'Multi-node Swarm without Kubernetes.',
    ],
    quickstackStrengths: [
      'Scheduled volume and database backups to S3, with restore in the UI.',
      'Users, groups, SSO, 2FA, and per-app permissions.',
      'Monitoring, logs, terminal, and database tools in one place.',
      'Kubernetes scheduling and Longhorn storage for multi-node clusters.',
    ],
    chooseThem: [
      'You want the simplest possible Swarm setup.',
      'You already run CapRover and it works.',
      'You do not need SSO, audit, or built-in backups.',
    ],
    chooseQuickstack: [
      'You need backups and restore as a first-class workflow.',
      'You need team access control and SSO.',
      'You want Kubernetes primitives without managing Kubernetes.',
    ],
    migration: [
      {
        title: 'Inventory apps',
        body: 'List CapRover apps, persistent directories, and databases. Note custom domains and environment variables.',
      },
      {
        title: 'Recreate and restore',
        body: 'Deploy each app as a QuickStack app or template, attach volumes, and restore data.',
      },
      {
        title: 'Move traffic',
        body: 'Add domains in QuickStack, verify HTTPS, then update DNS.',
      },
    ],
    faq: [
      {
        q: 'Does CapRover support backups?',
        a: 'CapRover has an experimental system backup, but it excludes volumes and database data. Volume and database backups are scripted by the operator. QuickStack includes schedules, retention, and restore.',
      },
      {
        q: `Can I use CapRover's one-click apps?`,
        a: 'No. QuickStack has its own templates; CapRover apps need to be recreated from their images.',
      },
      {
        q: 'Which is simpler?',
        a: 'CapRover. It has fewer concepts and a smaller feature surface. QuickStack asks you to think in projects, apps, and connections.',
      },
      {
        q: 'Is CapRover still maintained?',
        a: 'Yes, it is still maintained, though at a slower pace than newer platforms.',
      },
    ],
    related: ['coolify', 'dokku', 'easypanel'],
    sources: [
      { label: 'CapRover', url: 'https://caprover.com/' },
      { label: 'CapRover repository', url: 'https://github.com/caprover/caprover' },
    ],
    updated: '2026-10-24',
  },
  {
    slug: 'dokku',
    name: 'Dokku',
    category: 'self-hosted',
    model: 'Self-hosted',
    orchestration: 'Single-host Docker',
    tagline: 'The minimal, CLI-first Heroku alternative: git push and buildpacks.',
    eyebrow: 'Alternative to Dokku',
    verdict:
      'Dokku is still the leanest way to get Heroku-style deploys on a single server. QuickStack is the better choice once you need a UI, team permissions, managed databases, backups, or more than one node.',
    chips: ['Self-hosted', 'Single-host Docker', 'Free (MIT)'],
    priceFrom: 'Free (MIT) · Pro support paid',
    glance: {
      where: 'One Linux server (single host)',
      stack: 'Docker, buildpacks or Dockerfile, nginx, plugins',
      pricing: 'Free and open source (MIT); optional Pro support',
      data: 'Databases via plugins; backups and retention are DIY',
      scaling: 'Single host only; scale processes on that host',
      bestFor: 'CLI-driven developers who want the smallest possible platform',
    },
    theirStrengths: [
      'Tiny footprint and a very predictable, scriptable model.',
      'Heroku-compatible buildpacks and Procfile support.',
      'A plugin ecosystem that covers almost anything.',
    ],
    quickstackStrengths: [
      'A web UI with logs, terminal, metrics, and deployment history.',
      'Managed database templates and scheduled backups with restore.',
      'Users, groups, SSO, 2FA, and per-app permissions.',
      'Multi-node clusters with Longhorn storage when you outgrow one server.',
    ],
    chooseThem: [
      'You are comfortable with CLI-only operations.',
      'You want the absolute minimum number of moving parts.',
      'You already automate everything with scripts and plugins.',
    ],
    chooseQuickstack: [
      'Your team needs a UI and access control.',
      'You want databases and backups managed by the platform.',
      'You expect to add a second node.',
    ],
    migration: [
      {
        title: 'Export the app',
        body: 'Dokku apps are standard containers with a Procfile. Note buildpacks, environment variables, and persistent paths.',
      },
      {
        title: 'Recreate services',
        body: 'Deploy the app in QuickStack via Git or image, and replace database plugins with native templates.',
      },
      {
        title: 'Restore and switch',
        body: 'Restore dumps into the new databases, verify the app, then move DNS.',
      },
    ],
    faq: [
      {
        q: 'Can QuickStack deploy with git push?',
        a: 'QuickStack deploys from a connected Git repository through the UI, webhook, or API. It does not expose a Dokku-style git remote.',
      },
      {
        q: 'Does QuickStack support buildpacks?',
        a: 'It uses Railpack and framework presets, plus Dockerfile builds. Heroku-style buildpacks are not used directly.',
      },
      {
        q: 'Is Dokku multi-node?',
        a: 'No. Dokku is designed for a single host. QuickStack can start on one node and add workers.',
      },
      {
        q: 'Which is cheaper?',
        a: 'Both are free. The real difference is operational time: Dokku needs more scripting; QuickStack bundles more tooling.',
      },
    ],
    related: ['caprover', 'coolify', 'heroku'],
    sources: [
      { label: 'Dokku', url: 'https://dokku.com/' },
      { label: 'Dokku repository', url: 'https://github.com/dokku/dokku' },
    ],
    updated: '2026-10-24',
  },
  {
    slug: 'easypanel',
    name: 'Easypanel',
    category: 'self-hosted',
    model: 'Self-hosted',
    orchestration: 'Docker Swarm',
    tagline: 'A polished, commercial server panel with Docker Swarm and 750+ templates.',
    eyebrow: 'Alternative to Easypanel',
    verdict:
      'Easypanel offers the most polished out-of-the-box experience and the largest template catalog. QuickStack is open source, has no per-server license, and gives you Kubernetes primitives instead of Swarm.',
    chips: ['Self-hosted', 'Docker Swarm', 'From $14.90/server/mo'],
    priceFrom: 'Free up to 3 projects · from $14.90/server/mo',
    glance: {
      where: 'Your own servers, managed through Easypanel',
      stack: 'Docker Swarm, Traefik, proprietary control panel',
      pricing:
        'Free up to 3 projects; Hobby $14.90, Growth $23.90, Business $37.90 per server/month',
      data: 'Managed Postgres, MySQL, MongoDB, Redis; automatic backups and restore',
      scaling: 'One manager plus worker nodes (Business tier); designed for stateless services',
      bestFor: 'Agencies and teams that want a polished panel and are happy to pay per server',
    },
    theirStrengths: [
      'Very polished UI and a smooth first-run experience.',
      '750+ one-click services and built-in database management.',
      'Automatic backups, restore, monitoring, and 2FA.',
    ],
    quickstackStrengths: [
      'Fully open source (GPL-3.0), with no per-server license.',
      'Kubernetes scheduling, network policies, and replicated Longhorn storage for stateful multi-node workloads.',
      'A stable, self-hostable platform with no vendor dependency.',
      'Standard Kubernetes primitives make workloads more portable.',
    ],
    chooseThem: [
      'You want the most polished UI and do not mind paying.',
      'You need a huge template catalog for clients.',
      "You prefer Swarm's simpler operational model.",
    ],
    chooseQuickstack: [
      'Open source and license cost matter.',
      'You need multi-node Kubernetes and replicated storage.',
      'You want to avoid per-server pricing as you grow.',
    ],
    migration: [
      {
        title: 'Inventory projects',
        body: 'List projects, services, databases, and volumes. Export environment variables and dump databases.',
      },
      {
        title: 'Recreate in QuickStack',
        body: 'Deploy services as apps or templates, restore dumps, and attach volumes.',
      },
      {
        title: 'Move domains',
        body: 'Add domains, verify certificates, then switch DNS.',
      },
    ],
    faq: [
      {
        q: 'Is Easypanel open source?',
        a: 'No. The control panel is proprietary; templates and some tooling are public. QuickStack is GPL-3.0.',
      },
      {
        q: 'Why is Easypanel paid?',
        a: 'It is a commercial product licensed per server, with a free tier for up to three projects.',
      },
      {
        q: 'Does QuickStack have as many templates?',
        a: 'No. QuickStack ships a curated set of app and database templates, not 750+.',
      },
      {
        q: 'Can I self-host QuickStack for free?',
        a: 'Yes. QuickStack is free and open source; you pay only for the server.',
      },
    ],
    related: ['coolify', 'dokploy', 'caprover'],
    sources: [
      { label: 'Easypanel', url: 'https://easypanel.io/' },
      { label: 'Easypanel pricing', url: 'https://easypanel.io/pricing' },
      { label: 'Easypanel docs', url: 'https://easypanel.io/docs' },
    ],
    updated: '2026-10-24',
  },
];

export const managedAlternatives = alternatives.filter(
  (alternative) => alternative.category === 'managed',
);

export const selfHostedAlternatives = alternatives.filter(
  (alternative) => alternative.category === 'self-hosted',
);

export function getAlternative(slug: string) {
  return alternatives.find((alternative) => alternative.slug === slug);
}
