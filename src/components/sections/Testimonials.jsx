import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../../data/testimonials";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "../../utils/animations";
import { SectionHeader } from "../common/SectionHeader";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-b border-border bg-background px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Fictional Patronage"
          title="WORDS FROM OUR VERY SATISFIED CUSTOMERS."
          description="Satirical reflections from fictional USELESS™ patrons. No real-world endorsements or claims are implied."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-14 grid gap-6 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((item) => (
            <motion.blockquote
              key={item.id}
              variants={fadeUp}
              className="flex flex-col justify-between border border-border bg-surface p-8"
            >
              <div>
                <Quote className="h-5 w-5 text-brass" />
                <p className="mt-5 text-base font-medium leading-relaxed text-primary">
                  “{item.quote}”
                </p>
              </div>
              <footer className="mt-8 border-t border-border pt-4">
                <p className="text-sm font-bold text-primary">{item.author}</p>
                <p className="mt-0.5 text-xs text-[#5F5E53]">{item.title}</p>
                <p className="mt-2 tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
                  USELESS™ • {item.object}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
