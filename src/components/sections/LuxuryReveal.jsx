import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Box, Eye, EyeOff } from "lucide-react";
import { PRODUCTS } from "../../data/products";
import { useCart } from "../../hooks/useCart";
import { LUXURY_EASE } from "../../utils/animations";
import { formatPrice } from "../../utils/formatters";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { LuxuryVisual } from "../common/LuxuryVisual";
import { SectionHeader } from "../common/SectionHeader";

export function LuxuryReveal({ onView3D }) {
  const [unveiled, setUnveiled] = useState(false);
  const { addItem } = useCart();

  // Flagship piece: USL-005 Nothing Box
  const flagship = PRODUCTS.find((p) => p.id === "USL-005") || PRODUCTS[0];

  return (
    <section
      id="reveal"
      className="border-b border-border bg-background px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Interactive Monolith Stage */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-border bg-surface p-3">
              <LuxuryVisual
                type={flagship.visualType}
                src={flagship.image}
                aspect="square"
                alt={flagship.alt || `${flagship.brand} ${flagship.name}`}
                className={`transition-transform duration-700 ease-luxury ${
                  unveiled ? "scale-100" : "scale-95"
                }`}
              />
              <span className="sr-only" aria-live="polite">
                {unveiled
                  ? `${flagship.name} chamber unveiled.`
                  : `${flagship.name} chamber sealed.`}
              </span>

              <AnimatePresence>
                {!unveiled && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.7, ease: LUXURY_EASE } }}
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-primary/95 p-8 text-center text-background"
                  >
                    <p className="tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
                      {flagship.brand} • {flagship.id}
                    </p>
                    <p className="mt-3 text-3xl font-extrabold text-background">
                      Sealed Presentation Chamber
                    </p>
                    <p className="mt-2 max-w-xs text-xs leading-relaxed text-background/75">
                      Unveil our flagship architectural edition to inspect the
                      exacting geometry of nothing.
                    </p>
                    <Button
                      variant="ivory"
                      className="mt-8"
                      onClick={() => setUnveiled(true)}
                      leftIcon={<Eye className="h-4 w-4" />}
                    >
                      Unveil {flagship.name}
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Editorial Reveal Details */}
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Flagship Luxury Reveal"
              title="THE ART OF RECEIVING NOTHING."
              description={flagship.description}
            />

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Badge accent="brass">{flagship.edition}</Badge>
              <Badge accent="olive">{flagship.id}</Badge>
            </div>

            <dl className="mt-8 space-y-3 border-t border-border pt-6 text-xs">
              {flagship.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-4">
                  <dt className="font-medium text-muted">{spec.label}</dt>
                  <dd className="tabular-nums font-semibold text-primary">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant="primary" onClick={() => addItem(flagship)}>
                Acquire {flagship.name} • {formatPrice(flagship.price)}
              </Button>
              {onView3D && (
                <Button
                  variant="outline"
                  onClick={() => onView3D(flagship)}
                  leftIcon={<Box className="h-4 w-4 text-brass" />}
                >
                  Inspect in 3D
                </Button>
              )}
              {unveiled && (
                <Button
                  variant="outline"
                  onClick={() => setUnveiled(false)}
                  leftIcon={<EyeOff className="h-4 w-4" />}
                >
                  Re-Seal Chamber
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
