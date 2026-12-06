import { ArrowUp } from "lucide-react";
import { COLLECTIONS } from "../../data/collections";
import { BRAND_INFO, FOOTER_COLUMNS } from "../../data/navigation";

export function Footer() {
  const collectionLinks = COLLECTIONS.filter((c) => c.id !== "all");

  return (
    <footer className="border-t border-dark-surface bg-primary px-6 py-20 text-background lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Short Philosophy Column */}
          <div className="lg:col-span-4">
            <p className="font-sans text-2xl font-extrabold tracking-editorial text-background">
              {BRAND_INFO.name}
            </p>
            <p className="mt-3 font-sans text-base font-semibold text-brass">
              “{BRAND_INFO.tagline}”
            </p>
            <p className="mt-4 max-w-sm text-xs font-normal leading-relaxed text-background/75">
              {BRAND_INFO.maison}. An independent fictional luxury house devoted
              exclusively to exquisitely crafted objects of zero practical consequence.
            </p>
          </div>

          {/* Navigation & Collection Columns */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="font-sans text-[11px] font-bold uppercase tracking-widest text-brass">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs font-medium text-background/75 transition-colors hover:text-background focus:outline-none focus-visible:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="font-sans text-[11px] font-bold uppercase tracking-widest text-accent">
                USELESS™ Capsules
              </h3>
              <ul className="mt-4 space-y-2.5">
                {collectionLinks.map((col) => (
                  <li key={col.id}>
                    <a
                      href="#catalogue"
                      className="text-xs font-medium text-background/75 transition-colors hover:text-background focus:outline-none focus-visible:underline"
                    >
                      {col.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-background/15 pt-8 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <p className="font-sans text-[11px] font-medium uppercase tracking-widest text-background/60">
              {BRAND_INFO.copyright}
            </p>
            <p className="tabular-nums font-sans text-[11px] font-bold uppercase tracking-widest text-brass">
              Team: {BRAND_INFO.teamName} • Team ID: {BRAND_INFO.teamId}
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-widest text-brass transition-colors hover:text-background focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
