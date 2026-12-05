import { motion } from "framer-motion";
import { fadeUp, VIEWPORT_ONCE } from "../../utils/animations";

const ALIGN_CLASSES = {
  left: "text-left",
  center: "mx-auto text-center",
  right: "ml-auto text-right",
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  description,
  align = "left",
  separator = false,
  tone = "auto",
  className = "",
}) {
  const bodyCopy = description ?? subtitle;
  const alignClass = ALIGN_CLASSES[align] || ALIGN_CLASSES.left;
  const isLightText = tone === "light";

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={`max-w-2xl ${alignClass} ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 font-sans text-[11px] font-bold uppercase tracking-widest text-brass">
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-display-lg font-extrabold tracking-tight ${
          isLightText ? "text-background" : "text-primary"
        }`}
      >
        {title}
      </h2>

      {separator && (
        <div
          aria-hidden="true"
          className={`mt-5 h-px w-16 bg-brass ${
            align === "center" ? "mx-auto" : align === "right" ? "ml-auto" : ""
          }`}
        />
      )}

      {bodyCopy && (
        <p
          className={`mt-4 text-sm font-normal leading-relaxed sm:text-base ${
            isLightText ? "text-background/80" : "text-muted"
          }`}
        >
          {bodyCopy}
        </p>
      )}
    </motion.div>
  );
}
