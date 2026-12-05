import { useEffect, useRef } from "react";
import { createScrollContext } from "../../utils/gsapConfig";
import { SectionHeader } from "../common/SectionHeader";

const TENETS = [
  {
    number: "01",
    title: "Obsessive Craftsmanship",
    body: "Every USELESS™ piece is milled from titanium, hand-blown crystal, or Belgian linen—honoring materials usually reserved for things that do something.",
  },
  {
    number: "02",
    title: "Unapologetic Purposelessness",
    body: "Utility is a compromise. By removing function entirely, a USELESS™ object can never break, become obsolete, or demand your attention.",
  },
  {
    number: "03",
    title: "Singular Maison Provenance",
    body: "Designed, numbered, and packaged exclusively under the USELESS™ crest. No third-party collaborators. No compromises.",
  },
];

export function BrandPhilosophy() {
  const sectionRef = useRef(null);

  useEffect(() => {
    return createScrollContext(sectionRef, (gsap) => {
      gsap.from(".philosophy-item", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    });
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="border-b border-border bg-background px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Brand Philosophy"
              title="WE BELIEVE IN THE POWER OF NOTHING."
              separator
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg font-medium leading-relaxed text-[#5F5E53]">
              “True luxury is the freedom to own an object that refuses to justify
              its existence.”
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TENETS.map((tenet) => (
            <article
              key={tenet.number}
              className="philosophy-item border border-border bg-surface p-8 lg:p-10"
            >
              <span className="tabular-nums text-xs font-bold tracking-widest text-brass">
                {tenet.number}
              </span>
              <h3 className="mt-4 text-xl font-bold text-primary">
                {tenet.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F5E53]">
                {tenet.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
