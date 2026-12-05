import { useState } from "react";
import { motion } from "framer-motion";
import { PRODUCTS } from "../../data/products";
import { LUXURY_EASE } from "../../utils/animations";
import { SectionHeader } from "../common/SectionHeader";

export function UselessnessMeter() {
  const [selectedId, setSelectedId] = useState(PRODUCTS[4].id); // USL-005 Nothing Box
  const product = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];

  const metrics = [
    { label: "Uselessness", value: product.uselessnessScore },
    { label: "Luxury", value: 99.4 },
    {
      label: "Practical Value",
      value: Math.max(0, Number((100 - product.uselessnessScore).toFixed(1))),
    },
  ];

  return (
    <section
      id="meter"
      className="border-b border-border bg-background px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Diagnostic Instrument"
              title="SCIENTIFICALLY UNNECESSARY."
              description="Inspect any USELESS™ edition against our fictional laboratory benchmarks for non-utility."
            />

            <div className="mt-8 flex flex-wrap gap-2">
              {PRODUCTS.map((item) => {
                const isActive = item.id === product.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`min-h-[44px] border px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
                      isActive
                        ? "border-primary bg-primary text-background"
                        : "border-border bg-surface text-[#5F5E53] hover:border-primary hover:text-primary"
                    }`}
                  >
                    <span className="tabular-nums mr-1.5 text-brass">{item.id}</span>
                    {item.name}
                  </button>
                );
              })}
            </div>

            <p className="mt-6 text-xs font-medium text-muted">
              Disclosure: All Uselessness Meter scores are fictional satirical
              metrics calibrated exclusively for USELESS™ objects.
            </p>
          </div>

          {/* Readout Panel */}
          <div className="border border-border bg-surface p-8 lg:col-span-6 lg:p-10">
            <div className="flex items-baseline justify-between border-b border-border pb-4">
              <span className="tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
                {product.brand} • {product.id}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-accent">
                CERTIFIED USELESS
              </span>
            </div>

            <h3 className="mt-4 text-2xl font-extrabold text-primary">
              {product.name}
            </h3>

            <div className="mt-6 space-y-6">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#5F5E53]">{metric.label}</span>
                    <span className="tabular-nums font-bold text-primary">
                      {metric.value}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={metric.label}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={metric.value}
                    className="h-2.5 w-full overflow-hidden bg-background"
                  >
                    <motion.div
                      className="h-full w-full origin-left bg-accent"
                      initial={false}
                      animate={{ scaleX: metric.value / 100 }}
                      transition={{ duration: 0.5, ease: LUXURY_EASE }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
