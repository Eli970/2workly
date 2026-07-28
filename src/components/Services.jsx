import {
  Workflow,
  Bot,
  BarChart3,
  Puzzle,
} from "lucide-react";
import SectionReveal from "./SectionReveal";

const SERVICES = [
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Connect your tools and eliminate repetitive handoffs — from intake to approval to delivery.",
  },
  {
    icon: Bot,
    title: "AI Chatbots & Support",
    description:
      "Deploy assistants that resolve common questions, qualify leads, and escalate with context.",
  },
  {
    icon: BarChart3,
    title: "Data & Reporting Automation",
    description:
      "Replace manual spreadsheets with live dashboards and scheduled reports your team trusts.",
  },
  {
    icon: Puzzle,
    title: "Custom AI Integrations",
    description:
      "Embed models into your existing stack — CRM, ERP, or internal tools — with clear guardrails.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
            Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Automation built around how you actually work
          </h2>
          <p className="mt-4 text-lg text-muted">
            From first process map to production systems — practical AI that
            ships value in weeks, not quarters.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <SectionReveal key={service.title} delay={i * 0.06}>
                <article className="h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-[0_8px_30px_-18px_rgba(10,26,46,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-18px_rgba(10,26,46,0.28)]">
                  <div className="inline-flex rounded-xl bg-accent-50 p-2.5 text-accent-600">
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                    {service.description}
                  </p>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
