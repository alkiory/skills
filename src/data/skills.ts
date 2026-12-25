export interface Skill {
  slug: string;
  name: string;
  category: string;
  focus: string;
  description: string;
  trigger: string;
  surface: "local" | "public";
  version?: string;
  license?: string;
  repositoryUrl?: string;
  installCommand?: string;
  usageExamples?: Array<{ label: string; prompt: string }>;
}

export const skills: Skill[] = [
  {
    slug: "custom-design-lab",
    name: "Custom Design Lab",
    category: "Design systems",
    focus: "Interface critique · design systems · scoped implementation",
    description:
      "Inspect and improve interfaces in project context, from visual direction and accessibility through implementation and validation.",
    trigger: "UI design, critique, audit, design systems, components, responsive behavior, accessibility, or visual feedback.",
    surface: "public",
    version: "0.2.0",
    license: "MIT",
    repositoryUrl: "https://github.com/alkiory/custom-design-lab",
    installCommand: "npx skills add alkiory/custom-design-lab",
    usageExamples: [
      {
        label: "Review without changing files",
        prompt: "Review the onboarding screen and prioritize the biggest usability issues. Do not edit files.",
      },
      {
        label: "Make a scoped refinement",
        prompt: "Adjust the card spacing on the settings page only; preserve the existing visual style.",
      },
      {
        label: "Compare a design system",
        prompt: "Compare these component tokens with the interface and identify inconsistencies.",
      },
    ],
  },
  {
    slug: "alky-arch-topology-stack",
    name: "Architecture, topology & stack",
    category: "Architecture",
    focus: "Greenfield systems · boundaries · deployment",
    description:
      "Evaluate team scale, coupling, domain stability, execution profile, and operational budget before choosing topology or stack.",
    trigger: "Greenfield setup, structural refactors, domain boundaries, monoliths, microfrontends, or deployment topology.",
    surface: "local",
  },
  {
    slug: "alky-client-perf-offline",
    name: "Client performance & offline",
    category: "Frontend",
    focus: "Critical rendering path · web platform · offline",
    description:
      "Shape rendering budgets, CSS cascade boundaries, and offline-first flows around the client’s actual constraints.",
    trigger: "Frontend architecture, Core Web Vitals, design systems, native versus hybrid decisions, or offline sync.",
    surface: "local",
  },
  {
    slug: "alky-creative-web-brief",
    name: "Creative web brief",
    category: "Frontend",
    focus: "Creative direction · responsive interfaces · craft",
    description:
      "Turn a loose web brief into a clear visual direction, a distinctive page structure, and a crafted responsive interface.",
    trigger: "Landing pages, expressive web design, visual iteration, or turning spoken UI ideas into a concrete build.",
    surface: "local",
  },
  {
    slug: "alky-data-cdc-analytics",
    name: "Data CDC & analytics",
    category: "Data systems",
    focus: "OLTP / OLAP · event streams · historical data",
    description:
      "Separate transactional workloads from analytical pipelines with CDC, event streaming, and volume-aware latency budgets.",
    trigger: "Analytics, aggregated reporting, real-time alerts, audit exports, or event publishing.",
    surface: "local",
  },
  {
    slug: "alky-data-oltp-integrity",
    name: "Data integrity & transactions",
    category: "Data systems",
    focus: "Consistency · idempotency · audit trails",
    description:
      "Protect mutable workflows with strong consistency, concurrency control, idempotency, and immutable audit history.",
    trigger: "Mutable APIs, balances, payments, inventory, quotas, race conditions, or state machines.",
    surface: "local",
  },
  {
    slug: "alky-dev-docs",
    name: "Developer documentation",
    category: "Team practice",
    focus: "Guides · runbooks · versioning · agent instructions",
    description:
      "Create and maintain technical and product documentation, from onboarding guides to release notes and agent instructions.",
    trigger: "Writing, updating, reviewing, or synchronizing docs; preparing a release; or auditing documentation drift.",
    surface: "local",
  },
  {
    slug: "alky-security-boundary-guard",
    name: "Security boundary guard",
    category: "Security",
    focus: "Trust boundaries · validation · exposure reduction",
    description:
      "Reduce exposure by making trust boundaries explicit and validating data where it enters sensitive systems.",
    trigger: "Authentication, authorization, PII, payments, public APIs, CSP, or network isolation.",
    surface: "local",
  },
  {
    slug: "alky-user-story-writing",
    name: "User story writing",
    category: "Team practice",
    focus: "Epics · stories · acceptance criteria",
    description:
      "Write, split, and audit epics, user stories, technical tasks, and acceptance criteria with established quality lenses.",
    trigger: "Creating or refining stories, splitting epics, or reviewing backlog quality.",
    surface: "local",
  },
];
