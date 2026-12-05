import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BRAND_INFO, NAV_LINKS } from "../../data/navigation";
import { useCart } from "../../hooks/useCart";
import { LUXURY_EASE } from "../../utils/animations";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveHref(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`no-print sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/95 shadow-sm backdrop-blur-md"
          : "border-b border-border/60 bg-background/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Single-Brand Wordmark */}
        <a
          href="#top"
          className="font-sans text-xl font-extrabold tracking-editorial text-primary transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          aria-label="USELESS™ Home"
        >
          {BRAND_INFO.name}
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-1 font-sans text-xs font-semibold uppercase tracking-editorial transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
                  isActive
                    ? "text-primary"
                    : "text-muted hover:text-primary"
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-brass"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open USELESS™ Acquisition Bag (${totalItems} items)`}
            className="group inline-flex items-center gap-2.5 border border-border bg-surface px-4 py-2 font-sans text-xs font-bold uppercase tracking-editorial text-primary transition-colors hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            <ShoppingBag className="h-4 w-4 text-brass transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="hidden sm:inline">Bag</span>
            <span
              className={`inline-flex h-5 min-w-[20px] items-center justify-center px-1.5 text-[11px] font-bold ${
                totalItems > 0
                  ? "bg-primary text-background"
                  : "bg-background text-muted"
              }`}
            >
              {totalItems}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex items-center justify-center border border-border bg-surface p-2 text-primary transition-colors hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            aria-label="Mobile Navigation"
            className="border-b border-border bg-background px-6 py-6 shadow-md lg:hidden"
          >
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block border-l-2 py-1.5 pl-3 font-sans text-xs font-semibold uppercase tracking-editorial transition-colors ${
                        isActive
                          ? "border-brass text-primary"
                          : "border-transparent text-muted hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
