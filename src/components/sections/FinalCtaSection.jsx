import { ArrowUpRight } from "lucide-react";
import { Button } from "../common/Button";

export function FinalCtaSection() {
  return (
    <section className="no-print border-b border-border bg-background px-6 py-24 text-center lg:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-brass">
          USELESS™ • Final Consideration
        </p>
        <h2 className="editorial-heading mt-4 text-primary">
          YOU CAME FOR NOTHING. WE HOPE YOU FOUND IT.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#5F5E53] sm:text-base">
          Return to the permanent catalogue or let the USELESS™ Atelier select a
          numbered non-essential on your behalf.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="#catalogue">
            <Button variant="primary" size="lg" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
              Explore Catalogue
            </Button>
          </a>
          <a href="#generator">
            <Button variant="outline" size="lg">
              Try Useless Generator
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
