import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "../../data/collections";
import { staggerContainer, fadeUp, VIEWPORT_ONCE } from "../../utils/animations";
import { SectionHeader } from "../common/SectionHeader";

export function Collections({ activeCollection, onSelectCollection }) {
  const capsules = COLLECTIONS.filter((c) => c.id !== "all");

  const handleChoose = (collectionId) => {
    onSelectCollection(collectionId);
    const el = document.getElementById("catalogue");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="collections"
      className="border-b border-border bg-background px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Exclusive USELESS™ Collections"
          title="FOUR STUDIES IN REFINED ABSENCE."
          description="Each collection represents an original USELESS™ category—never external makers, always our own."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {capsules.map((col) => {
            const isActive = activeCollection === col.id;
            return (
              <motion.button
                key={col.id}
                type="button"
                variants={fadeUp}
                onClick={() => handleChoose(col.id)}
                className={`group flex min-h-[240px] flex-col justify-between border p-7 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
                  isActive
                    ? "border-primary bg-surface shadow-sm"
                    : "border-border bg-surface hover:border-brass"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-brass">
                      {col.eyebrow}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-primary">
                    {col.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5F5E53]">
                    {col.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4 text-[11px] font-bold uppercase tracking-widest text-accent group-hover:text-primary">
                  Filter Catalogue →
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
