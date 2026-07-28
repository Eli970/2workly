import { Mail } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}

function XIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 1.5h3.3l-7.2 8.23L24 22.5h-6.63l-5.19-6.79L6.24 22.5H2.94l7.7-8.8L0 1.5h6.8l4.69 6.21L18.9 1.5zm-1.16 18.88h1.83L6.39 3.38H4.42l13.32 17z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-navy-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-8 md:py-16">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted">
            Business automation and AI consulting that turns repetitive work
            into reliable systems.
          </p>
          <a
            href="mailto:hello@2workly.com"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition hover:text-accent-600"
          >
            <Mail size={16} />
            hello@2workly.com
          </a>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-navy-900">
            Navigate
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.95rem] text-muted transition hover:text-navy-900"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-navy-900">
            Connect
          </p>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex rounded-lg border border-navy-100 p-2.5 text-navy-700 transition hover:border-navy-200 hover:bg-navy-50"
            >
              <LinkedInIcon />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X / Twitter"
              className="inline-flex rounded-lg border border-navy-100 p-2.5 text-navy-700 transition hover:border-navy-200 hover:bg-navy-50"
            >
              <XIcon />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">
            Prefer a call? Use{" "}
            <a
              href="#contact"
              className="font-semibold text-navy-900 underline-offset-2 hover:underline"
            >
              Book a Call
            </a>{" "}
            and we’ll follow up within one business day.
          </p>
        </div>
      </div>

      <div className="border-t border-navy-100">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>© {new Date().getFullYear()} 2Workly. All rights reserved.</p>
          <p>Business automation & AI consulting</p>
        </div>
      </div>
    </footer>
  );
}
