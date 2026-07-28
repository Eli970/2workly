import { Quote } from "lucide-react";
import SectionReveal from "./SectionReveal";

const TESTIMONIALS = [
  {
    quote:
      "2Workly automated our lead intake and follow-ups in under a month. Our sales team finally spends time selling instead of updating spreadsheets.",
    name: "Maya Chen",
    role: "COO, Brightfield Commerce",
  },
  {
    quote:
      "The AI support assistant resolved the majority of Tier-1 tickets in week two. Customers get faster answers — and our agents handle the hard stuff.",
    name: "Jordan Hale",
    role: "Head of Support, Cascade Ops",
  },
  {
    quote:
      "Clear process, measurable pilots, no fluff. Their reporting automation alone paid for the engagement in the first quarter.",
    name: "Sam Okonkwo",
    role: "Founder, Summit Labs",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(165deg, #0a1a2e 0%, #0f2744 55%, #16365c 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 10%, rgba(20,184,166,0.35), transparent 55%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionReveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent-400">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Teams that stopped doing work twice
          </h2>
        </SectionReveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <SectionReveal key={t.name} delay={i * 0.07}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <Quote
                  className="text-accent-400"
                  size={22}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-white/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-display font-semibold text-white">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-sm text-white/55">{t.role}</p>
                </figcaption>
              </figure>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
