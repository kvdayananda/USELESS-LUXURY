import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Plus, Shuffle } from "lucide-react";
import { PRODUCTS } from "../../data/products";
import { useCart } from "../../hooks/useCart";
import { formatPrice, formatUselessness } from "../../utils/formatters";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { LuxuryVisual } from "../common/LuxuryVisual";
import { SectionHeader } from "../common/SectionHeader";

export function UselessGenerator({ onInspect }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { addItem } = useCart();

  const selected = PRODUCTS[currentIndex];

  const pickRandomNonRepeating = () => {
    if (PRODUCTS.length <= 1) return;
    let next = Math.floor(Math.random() * PRODUCTS.length);
    while (next === currentIndex) {
      next = Math.floor(Math.random() * PRODUCTS.length);
    }
    setCurrentIndex(next);
  };

  return (
    <section
      id="generator"
      className="border-b border-dark-surface bg-dark-surface px-6 py-24 text-background lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="USELESS™ Randomizer"
            title="LET NOTHING CHOOSE FOR YOU."
            description="Indecision is a burden of practical shopping. Allow our algorithm of pure indifference to select a USELESS™ edition on your behalf."
            tone="light"
          />
          <Button
            variant="secondary"
            size="lg"
            onClick={pickRandomNonRepeating}
            leftIcon={<Shuffle className="h-4 w-4" />}
          >
            Generate Object
          </Button>
        </div>

        <motion.div
          key={selected.id}
          initial={{ opacity: 0.75, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-14 grid items-center gap-10 border border-background/15 bg-primary p-8 lg:grid-cols-12 lg:p-12"
        >
          <div className="lg:col-span-5">
            <LuxuryVisual
              type={selected.visualType}
              src={selected.image}
              aspect="editorial"
              alt={selected.alt || `${selected.brand} ${selected.name}`}
              className="border border-background/15"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Badge accent="brass">{selected.edition}</Badge>
              <Badge accent="olive">
                {formatUselessness(selected.uselessnessScore)}
              </Badge>
            </div>

            <p className="mt-5 tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
              {selected.brand} • {selected.id}
            </p>
            <h3 className="mt-1 text-3xl font-extrabold text-background sm:text-4xl">
              {selected.name}
            </h3>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-background/80">
              {selected.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-background/15 pt-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-background/60">
                  Selected Price
                </p>
                <p className="tabular-nums text-3xl font-extrabold text-brass">
                  {formatPrice(selected.price)}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {onInspect && (
                  <Button
                    variant="outline-light"
                    onClick={() => onInspect(selected)}
                    leftIcon={<Eye className="h-4 w-4" />}
                  >
                    View Object
                  </Button>
                )}
                <Button
                  variant="ivory"
                  onClick={pickRandomNonRepeating}
                  leftIcon={<Shuffle className="h-4 w-4" />}
                >
                  Try Another
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => addItem(selected)}
                  leftIcon={<Plus className="h-4 w-4" />}
                >
                  Add to Bag
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
