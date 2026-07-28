import { Check } from "lucide-react";
import SectionReveal from "./SectionReveal";

const PLANS = [
  {
    name: "Starter",
    price: "$2,500",
    period: "project",
    description: "A focused pilot for one high-impact workflow.",
    features: [
      "Process discovery workshop",
      "1 automated workflow",
      "Tool integrations (up to 3)",
      "2 weeks of support",
    ],
    highlighted: false,
    cta: "Start a pilot",
  },
  {
    name: "Growth",
    price: "$6,500",
    period: "engagement",
    description: "Multi-workflow automation with AI assist where it counts.",
    features: [
      "Everything in Starter",
      "Up to 4 workflows",
      "AI chatbot or assistant",
      "Reporting dashboard",
      "30 days of iteration",
    ],
    highlighted: true,
    cta: "Book a Call",
  },
  {
    name: "Scale",
    price: "Custom",
    period: "retainer",
    description: "Ongoing automation partnership for complex ops.",
    features: [
      "Roadmap & prioritization",
      "Custom AI integrations",
      "Monitoring & SLA",
      "Team enablement",
      "Dedicated automation lead",
    ],
    highlighted: false,
    cta: "Talk to us",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-600">
            Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Clear packages. No black-box retainers.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Start with a pilot, expand what works — pricing that matches how
            automation actually lands in a business.
          </p>
        </SectionReveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <SectionReveal key={plan.name} delay={i * 0.07}>
              <article
                className={`flex h-full flex-col rounded-2xl border p-6 md:p-7 ${
                  plan.highlighted
                    ? "border-navy-900 bg-navy-900 text-white shadow-[0_20px_50px_-24px_rgba(10,26,46,0.55)]"
                    : "border-navy-100 bg-white shadow-[0_8px_30px_-18px_rgba(10,26,46,0.18)]"
                }`}
              >
                <h3
                  className={`font-display text-xl font-bold ${
                    plan.highlighted ? "text-white" : "text-navy-900"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    plan.highlighted ? "text-white/70" : "text-muted"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-white/55" : "text-muted"
                    }`}
                  >
                    / {plan.period}
                  </span>
                </div>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check
                        size={18}
                        className={`mt-0.5 shrink-0 ${
                          plan.highlighted ? "text-accent-400" : "text-accent-600"
                        }`}
                        strokeWidth={2.25}
                      />
                      <span
                        className={
                          plan.highlighted ? "text-white/85" : "text-navy-800"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 inline-flex items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold transition ${
                    plan.highlighted
                      ? "bg-accent-500 text-navy-950 hover:bg-accent-400"
                      : "bg-navy-900 text-white hover:bg-navy-800"
                  }`}
                >
                  {plan.cta}
                </a>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
