import { motion } from "framer-motion";
import { ArrowRight, ArrowDownRight } from "lucide-react";

function DashboardMockup() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-navy-900 text-white">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(20,184,166,0.35), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(42,95,150,0.5), transparent 50%)",
        }}
      />

      <div className="relative flex h-full flex-col p-5 sm:p-7 md:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent-400">
              Live ops
            </p>
            <p className="font-display text-lg font-semibold sm:text-xl">
              Automation dashboard
            </p>
          </div>
          <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-accent-400">
            12 active flows
          </span>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3 sm:gap-4">
          {[
            { label: "Hours saved", value: "128", unit: "this month" },
            { label: "Tickets auto-resolved", value: "84%", unit: "support" },
            { label: "Pipeline synced", value: "3.2k", unit: "records" },
            { label: "Cost reduction", value: "31%", unit: "ops spend" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.08, duration: 0.45 }}
              className="rounded-xl border border-white/10 bg-white/5 p-3 sm:p-4 backdrop-blur-sm"
            >
              <p className="text-[0.7rem] text-white/55 sm:text-xs">{stat.label}</p>
              <p className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-xs text-accent-400">{stat.unit}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-3 sm:mt-5 sm:p-4">
          <div className="mb-3 flex items-center justify-between text-xs text-white/55">
            <span>Workflow throughput</span>
            <span className="text-accent-400">+18% week</span>
          </div>
          <div className="flex h-16 items-end gap-1.5 sm:h-20 sm:gap-2">
            {[40, 55, 48, 70, 62, 78, 85, 72, 90, 88, 95, 100].map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-accent-600 to-accent-400"
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{
                  delay: 0.55 + i * 0.04,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-24 md:pt-28"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(165deg, #eef4fb 0%, #f5f8fc 42%, #e8f7f4 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.45]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(10,26,46,0.06) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 md:gap-12 md:px-8 md:pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:pb-28">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl"
          >
            2Workly
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mt-4 font-display text-[2.15rem] font-bold leading-[1.12] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.25rem]"
          >
            Automate the work that slows your business down
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 max-w-md text-lg leading-relaxed text-muted"
          >
            We design AI-powered workflows that cut busywork, connect your
            tools, and free your team to focus on growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              Book a Demo
              <ArrowRight size={16} />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 transition hover:text-navy-900"
            >
              See how it works
              <ArrowDownRight size={16} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[340px] overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(10,26,46,0.35)] sm:min-h-[400px] lg:min-h-[460px]"
        >
          <DashboardMockup />
        </motion.div>
      </div>
    </section>
  );
}
