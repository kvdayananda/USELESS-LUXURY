import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Box, X } from "lucide-react";
import { COLLECTIONS } from "../../data/collections";
import { PRODUCTS } from "../../data/products";
import { useCart } from "../../hooks/useCart";
import { useDialogFocus } from "../../hooks/useDialogFocus";
import { fadeIn, modalPanel } from "../../utils/animations";
import { formatPrice, formatUselessness } from "../../utils/formatters";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { LuxuryVisual } from "../common/LuxuryVisual";
import { ProductCard } from "../common/ProductCard";
import { SectionHeader } from "../common/SectionHeader";

export function ProductCatalog({
  activeCollection,
  onSelectCollection,
  selectedProduct: controlledSelected,
  onSelectProduct,
  onView3D,
}) {
  const modalRef = useRef(null);
  const [internalSelected, setInternalSelected] = useState(null);
  const selectedProduct =
    controlledSelected !== undefined ? controlledSelected : internalSelected;
  const setSelectedProduct = onSelectProduct || setInternalSelected;
  const { addItem } = useCart();

  const filteredProducts = useMemo(() => {
    if (activeCollection === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.collection === activeCollection);
  }, [activeCollection]);

  const handleCloseModal = useCallback(
    () => setSelectedProduct(null),
    [setSelectedProduct]
  );

  useDialogFocus(Boolean(selectedProduct), modalRef, handleCloseModal);

  return (
    <section
      id="catalogue"
      className="border-b border-border bg-background px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="USELESS™ Permanent Catalogue"
            title="OBJECTS OF QUESTIONABLE VALUE."
            description="Every piece is an original USELESS™ edition, individually numbered and accompanied by a Certificate of Nothing."
          />

          {/* Collection Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter USELESS™ catalogue by collection"
            className="flex flex-wrap gap-2"
          >
            {COLLECTIONS.map((col) => {
              const active = activeCollection === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCollection(col.id)}
                  className={`min-h-[44px] border px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
                    active
                      ? "border-primary bg-primary text-background"
                      : "border-border bg-surface text-[#5F5E53] hover:border-primary hover:text-primary"
                  }`}
                >
                  {col.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setSelectedProduct}
              onView3D={onView3D}
            />
          ))}
        </motion.div>
      </div>

      {/* Product Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProduct.name} Quick View`}
          >
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-primary/65 backdrop-blur-sm"
            />
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              variants={modalPanel}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative z-10 grid w-full max-w-3xl overflow-hidden border border-border bg-surface shadow-2xl md:grid-cols-2"
            >
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="absolute right-4 top-4 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border bg-surface text-primary hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="border-b border-border md:border-b-0 md:border-r">
                <LuxuryVisual
                  type={selectedProduct.visualType}
                  src={selectedProduct.image}
                  aspect="square"
                  alt={selectedProduct.alt || `${selectedProduct.brand} ${selectedProduct.name}`}
                />
              </div>

              <div className="flex flex-col justify-between p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge accent="brass">{selectedProduct.edition}</Badge>
                    <Badge accent="olive">
                      {formatUselessness(selectedProduct.uselessnessScore)}
                    </Badge>
                  </div>
                  <p className="mt-4 tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
                    {selectedProduct.brand} • {selectedProduct.id}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-primary">
                    {selectedProduct.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5F5E53]">
                    {selectedProduct.description}
                  </p>

                  <dl className="mt-6 space-y-2.5 border-t border-border pt-4 text-xs">
                    {selectedProduct.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4">
                        <dt className="font-medium text-muted">{spec.label}</dt>
                        <dd className="tabular-nums text-right font-semibold text-primary">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <span className="tabular-nums text-2xl font-extrabold text-primary">
                    {formatPrice(selectedProduct.price)}
                  </span>
                  <div className="flex items-center gap-2">
                    {onView3D && (
                      <Button
                        variant="outline"
                        leftIcon={<Box className="h-4 w-4 text-brass" />}
                        onClick={() => {
                          const prod = selectedProduct;
                          setSelectedProduct(null);
                          onView3D(prod);
                        }}
                      >
                        VIEW IN 3D
                      </Button>
                    )}
                    <Button
                      variant="primary"
                      onClick={() => {
                        addItem(selectedProduct);
                        setSelectedProduct(null);
                      }}
                    >
                      Add to Bag
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
