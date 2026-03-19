import Link from "next/link";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TitleRotator } from "@/components/title-rotator";
import { HeroBlob } from "@/components/hero-blob";

const highlights = [
  "On-call comms and triage stay within policy.",
  "Revenue ops hygiene runs on a schedule, not best effort.",
  "Customer updates ship automatically with approvals in-line.",
];

const stats = [
  { label: "Pilot", value: "2 weeks" },
  { label: "Integrations", value: "12+" },
  { label: "Coverage", value: "24/7" },
];

const capabilities = [
  {
    title: "Incident operations",
    body: "Detect, draft, route, and update across Slack, PagerDuty, and Jira with clear approvals.",
  },
  {
    title: "Revenue hygiene",
    body: "Enforce fields, sync CRM↔ERP, and nudge owners with suggested next steps.",
  },
  {
    title: "Customer updates",
    body: "Pull telemetry and craft tailored notes for execs, customers, and internal channels.",
  },
];

const faqs = [
  {
    q: "Where does it run?",
    a: "We deploy in your VPC or a dedicated tenant, with scoped access per workflow.",
  },
  {
    q: "How are actions controlled?",
    a: "Runbooks become guardrails. Approvals sit in Slack or email with full audit trails.",
  },
  {
    q: "How do we start?",
    a: "Pick one workflow, wire data, launch a contained pilot, then expand.",
  },
];

const container = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-10";

type PillProps = {
  children: React.ReactNode;
};

function Pill({ children }: PillProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground/70">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(90,53,42,0.14),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(154,124,103,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(90,53,42,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(90,53,42,0.08)_1px,transparent_1px)] bg-[size:180px_180px]" />
      </div>

      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className={`${container} flex flex-wrap items-center justify-between gap-3 py-4`}>
          <div className="text-lg font-bold uppercase tracking-tight">worldworks systems</div>
          <nav className="hidden items-center gap-4 text-sm font-medium text-foreground/70 md:flex">
            <Link className="transition hover:text-foreground" href="#capabilities">
              Capabilities
            </Link>
            <Link className="transition hover:text-foreground" href="#faq">
              FAQ
            </Link>
          </nav>
          <Button className="w-full sm:w-auto" asChild>
            <Link href="#demo">Book a demo</Link>
          </Button>
        </div>
      </header>

      <main className="relative z-10 pb-12">
        <section className="pt-12 lg:pt-20" id="top">
          <div className="relative">
            <HeroBlob />
          </div>
          <div className={`${container} grid gap-8 lg:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center relative z-10`}>
            <div className="space-y-5 text-center md:text-left">
              <Pill>Agentic AI for operations</Pill>
              <h1 className="font-display text-4xl leading-tight tracking-tight md:text-5xl">
                <TitleRotator />
              </h1>
              <p className="text-lg text-muted-foreground md:max-w-2xl md:text-left md:mx-0 mx-auto">
                WorldWorks ships production-safe agents for the workflows you repeat daily—incident comms, revenue hygiene, and customer updates—without adding governance risk.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <Button size="lg" className="w-full sm:w-auto" asChild>
                  <Link href="#demo">Book a demo</Link>
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                  <Link href="#capabilities">See capabilities</Link>
                </Button>
              </div>
              <div className="grid gap-2 md:mx-0 mx-auto max-w-2xl">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-xl border border-border/60 bg-card/80 px-3 py-3">
                    <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-md bg-primary/15 text-primary">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-base font-medium text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-border/70 bg-card/90 p-5 sm:p-6 shadow-lg shadow-foreground/10 backdrop-blur-sm lg:mt-0 mt-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-foreground/70">Pilot snapshot</div>
                <Pill>Audit-ready</Pill>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-xl border border-border/60 bg-background/40 px-3 py-3 text-center">
                    <div className="text-sm uppercase tracking-[0.08em] text-foreground/70">{item.label}</div>
                    <div className="font-display text-2xl font-bold">{item.value}</div>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Two-week setup: connect tools, codify guardrails, launch with approvals and full observability.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12" id="capabilities">
          <div className={container}>
            <div className="space-y-3 text-center md:text-left">
              <Pill>What we handle</Pill>
              <h2 className="font-display text-3xl leading-tight md:text-4xl">Your high-friction workflows, automated.</h2>
              <p className="max-w-3xl text-lg text-muted-foreground md:mx-0 mx-auto">
                Pick one lane to start. We’ll wire your systems, add approvals, and deliver observable agents you can audit.
              </p>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="flex h-full flex-col gap-3 rounded-2xl border border-border/70 bg-card/90 p-5 shadow-md shadow-foreground/10 text-center md:text-left"
                >
                  <h3 className="font-display text-xl leading-snug">{cap.title}</h3>
                  <p className="text-sm text-muted-foreground">{cap.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12" id="demo">
          <div className={container}>
            <div className="grid gap-6 rounded-3xl border border-border/70 bg-card/90 p-5 sm:p-6 shadow-xl shadow-foreground/10 backdrop-blur-sm lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-3 text-center md:text-left">
                <Pill>Quick start</Pill>
                <h2 className="font-display text-3xl leading-tight md:text-4xl">Ship your first agent in two weeks.</h2>
                <p className="text-lg text-muted-foreground md:mx-0 mx-auto">
                  We stay on-call through rollout, approvals, and tuning. You keep control with versioned guardrails and full traces.
                </p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <Button size="lg" className="w-full sm:w-auto" asChild>
                    <Link href="mailto:hello@worldworks.systems">Book a demo</Link>
                  </Button>
                  <Button size="lg" variant="ghost" className="w-full sm:w-auto" asChild>
                    <Link href="#faq">View FAQ</Link>
                  </Button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {stats.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1 rounded-2xl border border-border/70 bg-background/50 px-4 py-3">
                    <div className="text-sm uppercase tracking-[0.08em] text-foreground/70">{item.label}</div>
                    <div className="font-display text-2xl font-bold text-primary">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pb-14" id="faq">
          <div className={container}>
            <div className="space-y-3 text-center md:text-left">
              <Pill>FAQ</Pill>
              <h2 className="font-display text-3xl leading-tight md:text-4xl">The essentials, answered.</h2>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {faqs.map((item) => (
                <details key={item.q} className="rounded-2xl border border-border/70 bg-card/90 px-4 py-3 shadow-md shadow-foreground/10">
                  <summary className="cursor-pointer text-base font-semibold text-foreground">{item.q}</summary>
                  <p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/70 bg-card/90 py-6 backdrop-blur-sm">
        <div className={`${container} flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between`}>
          <div>
            <div className="text-base font-bold uppercase tracking-tight">worldworks systems</div>
            <p className="text-sm text-muted-foreground">Agentic AI built for production operations.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-medium text-foreground/80">
            <Link className="transition hover:text-foreground" href="#capabilities">
              Capabilities
            </Link>
            <Link className="transition hover:text-foreground" href="#faq">
              FAQ
            </Link>
            <Link className="transition hover:text-foreground" href="mailto:hello@worldworks.systems">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
