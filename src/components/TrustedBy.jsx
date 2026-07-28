import SectionReveal from "./SectionReveal";

const LOGOS = [
  "Northline",
  "Cascade Ops",
  "Brightfield",
  "Helix Retail",
  "Summit Labs",
  "Vertex CRM",
];

export default function TrustedBy() {
  return (
    <section className="border-y border-navy-100/80 bg-white/60 py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionReveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Trusted by growing teams
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 md:gap-x-14">
            {LOGOS.map((name) => (
              <span
                key={name}
                className="font-display text-lg font-semibold tracking-tight text-navy-900/25 transition hover:text-navy-900/45 sm:text-xl"
              >
                {name}
              </span>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
