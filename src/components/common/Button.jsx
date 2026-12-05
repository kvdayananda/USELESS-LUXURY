import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-background border border-primary hover:bg-dark-surface hover:border-dark-surface",
  secondary:
    "bg-accent text-surface border border-accent hover:bg-accent/90",
  outline:
    "bg-transparent text-primary border border-border hover:border-primary hover:bg-surface/60",
  "outline-light":
    "bg-transparent text-background border border-background/35 hover:border-background hover:bg-background/10",
  text:
    "bg-transparent text-primary border border-transparent hover:text-accent px-2",

  /* Backward-compatible aliases for existing sections */
  champagne:
    "bg-primary text-background border border-primary hover:bg-dark-surface",
  ivory:
    "bg-surface text-primary border border-border hover:border-primary",
  lime:
    "bg-accent text-surface border border-accent hover:bg-accent/90",
  ghost:
    "bg-transparent text-brass border border-brass/50 hover:border-brass hover:bg-brass/10",
};

const SIZE_CLASSES = {
  sm: "px-4 py-2 text-[11px]",
  md: "px-6 py-3 text-xs",
  lg: "px-8 py-4 text-xs sm:text-sm",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  leftIcon = null,
  rightIcon = null,
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...props
}) {
  const isDisabled = disabled || loading;
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass =
    variant === "text" ? "py-2 text-xs" : SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 font-sans font-bold uppercase tracking-editorial transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-45 ${sizeClass} ${variantClass} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!loading && rightIcon}
    </motion.button>
  );
}
