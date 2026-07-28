import { Search, Hammer, Zap } from "lucide-react";
import SectionReveal from "./SectionReveal";

const STEPS = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "We map your processes, tools, and bottlenecks to find the highest-ROI automation opportunities.",
  },
  {
    number: "02",
    icon: Hammer,
    title: "Build",
    description:
      "We design and ship workflows, integrations, and AI agents tailored to your stack and team.",
  },
  {
    number: "03",
    icon: Zap,
    title: "Automate",
    description:
      "We launch, monitor, and refine — so systems keep compounding value as your business grows.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #eef4fb 50%, #f5f8fc 100%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            From idea to running systems in three steps
          </h2>
          <p className="mt-4 text-lg text-muted">
            A clear path from discovery to durable automation — with you in the
            loop at every milestone.
          </p>
        </SectionReveal>

        <div className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          <div
            className="pointer-events-none absolute top-[2.75rem] right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-navy-200 to-transparent md:block"
            aria-hidden="true"
          />

          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <SectionReveal key={step.title} delay={i * 0.08}>
                <div className="relative flex flex-col items-center text-center md:px-4">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-navy-100 bg-white text-navy-900 shadow-[0_8px_24px_-12px_rgba(10,26,46,0.25)]">
                    <Icon size={24} strokeWidth={1.75} />
                  </div>
                  <span className="mt-5 font-display text-sm font-semibold tracking-[0.12em] text-accent-600">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-navy-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
