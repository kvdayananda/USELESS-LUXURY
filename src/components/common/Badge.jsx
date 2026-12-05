export function Badge({ children, accent = "default", className = "" }) {
  const styles =
    accent === "lime" || accent === "olive"
      ? "border-accent/40 bg-accent/10 text-accent"
      : accent === "gold" || accent === "brass"
      ? "border-brass/50 bg-brass/10 text-brass"
      : "border-border bg-surface text-muted";

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-widest ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
