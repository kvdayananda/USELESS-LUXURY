import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { useDialogFocus } from "../../hooks/useDialogFocus";
import { drawerSlide, fadeIn } from "../../utils/animations";
import { formatPrice } from "../../utils/formatters";
import { Button } from "../common/Button";
import { LuxuryVisual } from "../common/LuxuryVisual";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    totalItems,
    certificateIncluded,
  } = useCart();

  const drawerRef = useRef(null);
  const [demoConfirmed, setDemoConfirmed] = useState(false);

  const handleDemoAcquire = () => {
    setDemoConfirmed(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = useCallback(() => {
    setDemoConfirmed(false);
    closeCart();
  }, [closeCart]);

  useDialogFocus(isOpen, drawerRef, handleClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="USELESS™ Acquisition Bag"
        >
          {/* Dark Overlay */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={handleClose}
            className="fixed inset-0 bg-primary/65 backdrop-blur-sm"
          />

          {/* Slide-in Drawer */}
          <motion.aside
            ref={drawerRef}
            tabIndex={-1}
            variants={drawerSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-background text-primary shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-surface px-6 py-5">
              <div>
                <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-brass">
                  USELESS™ Acquisition Bag ({totalItems})
                </p>
                <h2 className="mt-0.5 font-sans text-xl font-extrabold tracking-tight text-primary">
                  Selected Non-Essentials
                </h2>
              </div>
              <button
                type="button"
                autoFocus
                onClick={handleClose}
                aria-label="Close acquisition bag"
                className="border border-border bg-background p-2 text-muted transition-colors hover:border-primary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {demoConfirmed ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle2 className="mb-4 h-10 w-10 text-accent" />
                  <p className="font-sans text-[11px] font-bold uppercase tracking-widest text-brass">
                    Frontend Simulation
                  </p>
                  <h3 className="mt-2 font-sans text-2xl font-extrabold text-primary">
                    Nothing Has Been Dispatched.
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                    No payment was processed and no parcel will arrive. Thank you for
                    honoring the USELESS™ aesthetic.
                  </p>
                  <Button variant="outline" className="mt-8" onClick={handleClose}>
                    Return to Maison
                  </Button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center border border-border bg-surface text-brass">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <p className="font-sans text-xl font-bold text-primary">
                    Your bag is impeccably empty.
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
                    Which is, strictly speaking, our purest product. Yet you may still
                    acquire an object from the USELESS™ Catalogue.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 border border-border bg-surface p-4"
                    >
                      <div className="h-20 w-20 shrink-0 border border-border">
                        <LuxuryVisual
                          type={item.visualType}
                          src={item.image}
                          aspect="square"
                          alt={`${item.brand} ${item.name}`}
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-brass">
                              {item.brand} • {item.id}
                            </p>
                            <h3 className="mt-0.5 font-sans text-sm font-semibold text-primary">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 font-sans text-xs font-medium text-muted">
                              {formatPrice(item.price)} each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-muted transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-border bg-background">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="p-1.5 text-muted transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 font-sans text-xs font-bold text-primary">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="p-1.5 text-muted transition-colors hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <p className="font-sans text-sm font-bold text-primary">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !demoConfirmed && (
              <div className="border-t border-border bg-surface px-6 py-5">
                {certificateIncluded && (
                  <div className="mb-4 flex items-center justify-between border border-accent/30 bg-accent/10 px-3 py-2">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-accent">
                      Included: Certificate of Nothing
                    </span>
                    <span className="font-sans text-[10px] font-semibold text-primary">
                      COMPLIMENTARY
                    </span>
                  </div>
                )}

                <div className="mb-4 flex items-baseline justify-between">
                  <span className="font-sans text-xs font-bold uppercase tracking-editorial text-muted">
                    Demo Subtotal
                  </span>
                  <span className="font-sans text-2xl font-extrabold text-primary">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <Button
                  variant="primary"
                  className="w-full"
                  onClick={handleDemoAcquire}
                >
                  Complete Demo Acquisition
                </Button>
                <p className="mt-2.5 text-center font-sans text-[11px] font-medium text-muted">
                  Frontend simulation only • No payment or shipping
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
