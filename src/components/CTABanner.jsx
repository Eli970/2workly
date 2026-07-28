import { ArrowRight } from "lucide-react";
import SectionReveal from "./SectionReveal";

export default function CTABanner() {
  return (
    <section className="px-5 pb-8 md:px-8 md:pb-12">
      <SectionReveal className="mx-auto max-w-6xl overflow-hidden rounded-3xl">
        <div
          className="relative px-6 py-14 text-center sm:px-10 md:py-16"
          style={{
            background:
              "linear-gradient(135deg, #0a1a2e 0%, #16365c 48%, #0f766e 140%)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.12) 1px, transparent 0)",
              backgroundSize: "22px 22px",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to put busywork on autopilot?
            </h2>
            <p className="mt-4 text-lg text-white/75">
              Book a free consultation with 2Workly. We’ll map one high-impact
              process and show you what automation could look like in 30 days.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-accent-50"
            >
              Book a free consultation
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
