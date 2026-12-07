/* Logo mark: navy rounded badge with a white "K" formed by a route line and
   an orange waypoint dot. Header shows this mark + the short wordmark
   "KYEKYE" only — never the full business name as header text. */
export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="Kyekye Logistics — home">
      <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-hidden="true" className="shrink-0">
        <rect width="40" height="40" rx="10" fill={dark ? "var(--color-bg)" : "var(--color-navy)"} />
        <path d="M13 10v20M13 20l9-9M15.5 17.5L25 29" stroke={dark ? "var(--color-navy)" : "var(--color-bg)"} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="28.5" cy="10.5" r="3.5" fill="var(--color-accent)" />
      </svg>
      <span className={`font-display text-[19px] font-extrabold tracking-[0.14em] ${dark ? "text-navy" : "text-white"}`}>
        KYEKYE
      </span>
    </span>
  );
}
