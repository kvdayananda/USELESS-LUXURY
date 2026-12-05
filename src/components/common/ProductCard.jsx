import { memo, useState } from "react";
import { motion } from "framer-motion";
import { Box, Check, Eye, Plus } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { formatPrice, formatUselessness } from "../../utils/formatters";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { LuxuryVisual } from "./LuxuryVisual";

export const ProductCard = memo(function ProductCard({
  product,
  onInspect,
  onView3D,
}) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAcquire = () => {
    addItem(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <motion.article
      layout
      className="group flex flex-col border border-border bg-surface transition-colors duration-300 hover:border-brass"
    >
      {/* 4:3 Studio Visual */}
      <div className="relative overflow-hidden border-b border-border">
        <LuxuryVisual
          type={product.visualType}
          src={product.image}
          aspect="editorial"
          alt={product.alt || `${product.brand} ${product.name}`}
        />
        <div className="absolute left-4 top-4">
          <Badge accent="brass">{product.edition}</Badge>
        </div>
        {onView3D && (
          <button
            type="button"
            onClick={() => onView3D(product)}
            aria-label={`Open 360° 3D view for ${product.name}`}
            className="absolute bottom-3 right-3 inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 border border-border bg-surface/95 px-3.5 py-2 text-[10px] font-bold uppercase tracking-widest text-primary shadow-sm backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary hover:text-background focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            <Box className="h-3.5 w-3.5 text-brass" />
            360° 3D
          </button>
        )}
        <button
          type="button"
          onClick={() => onInspect(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border bg-surface/90 text-primary opacity-0 backdrop-blur-sm transition-all duration-300 hover:border-primary group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
              {product.brand} • {product.id}
            </span>
            <span className="tabular-nums text-[11px] font-bold text-accent">
              {formatUselessness(product.uselessnessScore)}
            </span>
          </div>

          <h3 className="mt-2 text-xl font-semibold text-primary">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5F5E53]">
            {product.tagline}
          </p>
        </div>

        <div className="mt-6 border-t border-border pt-4">
          <div className="flex items-center justify-between">
            <span className="tabular-nums text-xl font-extrabold text-primary">
              {formatPrice(product.price)}
            </span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => onInspect(product)}>
                Details
              </Button>
              <Button
                variant={justAdded ? "secondary" : "primary"}
                size="sm"
                onClick={handleAcquire}
                aria-label={`Add ${product.name} to bag`}
                leftIcon={
                  justAdded ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )
                }
              >
                {justAdded ? "Added" : "Acquire"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
});
