import { Clock, TrendingDown, ShieldCheck, Rocket } from "lucide-react";
import SectionReveal from "./SectionReveal";

const BENEFITS = [
  {
    icon: Clock,
    stat: "20+ hrs",
    label: "saved per week",
    detail: "Reclaim time from manual data entry, status chasing, and copy-paste work.",
  },
  {
    icon: TrendingDown,
    stat: "30%",
    label: "lower ops cost",
    detail: "Reduce tooling sprawl and overtime by automating the highest-volume tasks.",
  },
  {
    icon: ShieldCheck,
    stat: "Fewer errors",
    label: "in critical flows",
    detail: "Standardize handoffs with validation, audit trails, and human-in-the-loop checks.",
  },
  {
    icon: Rocket,
    stat: "Weeks",
    label: "to first win",
    detail: "Ship a focused pilot fast, measure impact, then expand with confidence.",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <SectionReveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
              Results
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Outcomes your team can feel every week
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              We measure success in hours returned, costs avoided, and processes
              that run without babysitting — not vanity AI demos.
            </p>
          </SectionReveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((item, i) => {
              const Icon = item.icon;
              return (
                <SectionReveal key={item.label} delay={i * 0.06}>
                  <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-[0_8px_30px_-18px_rgba(10,26,46,0.18)]">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-navy-50 p-2 text-navy-700">
                        <Icon size={20} strokeWidth={1.75} />
                      </div>
                      <div>
                        <p className="font-display text-2xl font-bold tracking-tight text-navy-900">
                          {item.stat}
                        </p>
                        <p className="text-sm font-semibold text-accent-600">
                          {item.label}
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-muted">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
