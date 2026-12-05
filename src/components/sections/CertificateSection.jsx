import { useState } from "react";
import { Award, Printer } from "lucide-react";
import { PRODUCTS } from "../../data/products";
import { Button } from "../common/Button";
import { SectionHeader } from "../common/SectionHeader";

export function CertificateSection() {
  const [recipient, setRecipient] = useState("Baroness of Quietude");
  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[4].id);

  const displayRecipient = recipient.trim() || "Distinguished Patron";
  const inscribedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <section
      id="certificate"
      className="border-b border-border bg-background px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="no-print lg:col-span-5">
            <SectionHeader
              eyebrow="Complimentary Provenance"
              title="PROOF THAT YOU OWN NOTHING."
              description="Preview a ceremonial USELESS™ deed inscribed with your chosen name and object. Fictional souvenir only—does not constitute or prove an actual purchase."
            />

            <div className="mt-8 space-y-4">
              <div>
                <label
                  htmlFor="certificate-name"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-brass"
                >
                  Inscribe Patron Name
                </label>
                <input
                  id="certificate-name"
                  type="text"
                  maxLength={48}
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Enter your name..."
                  className="min-h-[44px] w-full border border-border bg-surface px-4 py-3 text-sm text-primary placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="certificate-product"
                  className="mb-2 block text-[11px] font-bold uppercase tracking-widest text-brass"
                >
                  Inscribe USELESS™ Object
                </label>
                <select
                  id="certificate-product"
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="min-h-[44px] w-full border border-border bg-surface px-4 py-3 text-sm text-primary focus:border-primary focus:outline-none"
                >
                  {PRODUCTS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.id} — {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <Button
                variant="outline"
                onClick={() => window.print()}
                leftIcon={<Printer className="h-4 w-4" />}
              >
                Print Certificate
              </Button>
            </div>
          </div>

          {/* Live Embossed Certificate Preview */}
          <div className="lg:col-span-7">
            <div className="border-2 border-brass bg-surface p-8 text-primary shadow-sm sm:p-12">
              <div className="border border-border p-6 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-muted">
                    Maison USELESS™ • Ceremonial Registry
                  </span>
                  <span className="tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
                    {inscribedProduct.id}
                  </span>
                </div>

                <div className="py-10 text-center">
                  <Award className="mx-auto h-8 w-8 text-brass" />
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-muted">
                    Fictional Deed of Non-Utility
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Certificate of Nothing
                  </h3>
                  <p className="mt-6 text-xs font-bold uppercase tracking-editorial text-muted">
                    Conferred Upon
                  </p>
                  <p className="mt-2 text-2xl font-bold text-primary sm:text-3xl">
                    {displayRecipient}
                  </p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-editorial text-brass">
                    For the Symbolic Contemplation of {inscribedProduct.name}
                  </p>
                  <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-[#5F5E53]">
                    This satirical keepsake affirms the USELESS™ philosophy:{" "}
                    <span className="font-semibold text-primary">
                      Nothing Ordinary. Nothing Necessary.
                    </span>{" "}
                    It does not represent or verify an actual commercial purchase.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 tabular-nums text-[11px] font-bold uppercase tracking-widest text-muted">
                  <span>Utility: 0.00%</span>
                  <span>Signed: Maison USELESS™</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
