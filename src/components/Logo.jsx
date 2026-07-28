export default function Logo({ className = "", wordmarkClassName = "" }) {
  return (
    <a
      href="#top"
      className={`inline-flex items-center gap-2.5 no-underline text-navy-900 ${className}`}
      aria-label="2Workly home"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="9" fill="#0a1a2e" />
        <path
          d="M10 18c0-4.4 3.6-8 8-8"
          stroke="#14b8a6"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M26 18c0 4.4-3.6 8-8 8"
          stroke="#14b8a6"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="18" cy="18" r="3.2" fill="#14b8a6" />
        <path
          d="M22.5 11.5l2.2-2.2M11.5 24.5l-2.2 2.2"
          stroke="#2dd4bf"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-[1.35rem] font-bold tracking-tight leading-none ${wordmarkClassName}`}
      >
        2Workly
      </span>
    </a>
  );
}
