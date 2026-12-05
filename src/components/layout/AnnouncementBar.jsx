import { BRAND_INFO } from "../../data/navigation";

export function AnnouncementBar() {
  const items = [
    BRAND_INFO.announcement,
    BRAND_INFO.name,
    BRAND_INFO.tagline.toUpperCase(),
    "COMPLIMENTARY CERTIFICATE OF NOTHING WITH EVERY ACQUISITION",
  ];

  return (
    <div
      role="region"
      aria-label="Maison Announcement"
      className="no-print relative z-50 overflow-hidden border-b border-dark-surface bg-primary py-2.5 text-background"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {[...items, ...items].map((text, idx) => (
          <span
            key={`${text}-${idx}`}
            className="inline-flex items-center gap-10 font-sans text-[11px] font-bold uppercase tracking-widest"
          >
            <span>{text}</span>
            <span aria-hidden="true" className="text-brass">
              •
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
