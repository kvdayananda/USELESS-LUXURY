import { lazy, Suspense, useState } from "react";
import { MotionConfig } from "framer-motion";
import { CartProvider } from "./context/CartContext";
import { AnnouncementBar } from "./components/layout/AnnouncementBar";
import { Navbar } from "./components/layout/Navbar";
import { Hero } from "./components/sections/Hero";
import { BrandPhilosophy } from "./components/sections/BrandPhilosophy";
import { Collections } from "./components/sections/Collections";
import { ProductCatalog } from "./components/sections/ProductCatalog";

const CartDrawer = lazy(() =>
  import("./components/layout/CartDrawer").then((m) => ({ default: m.CartDrawer }))
);
const Footer = lazy(() =>
  import("./components/layout/Footer").then((m) => ({ default: m.Footer }))
);
const Product3DViewer = lazy(() =>
  import("./components/common/Product3DViewer").then((m) => ({
    default: m.Product3DViewer,
  }))
);
const UselessGenerator = lazy(() =>
  import("./components/sections/UselessGenerator").then((m) => ({
    default: m.UselessGenerator,
  }))
);
const UselessnessMeter = lazy(() =>
  import("./components/sections/UselessnessMeter").then((m) => ({
    default: m.UselessnessMeter,
  }))
);
const LuxuryReveal = lazy(() =>
  import("./components/sections/LuxuryReveal").then((m) => ({
    default: m.LuxuryReveal,
  }))
);
const Testimonials = lazy(() =>
  import("./components/sections/Testimonials").then((m) => ({
    default: m.Testimonials,
  }))
);
const NothingClub = lazy(() =>
  import("./components/sections/NothingClub").then((m) => ({
    default: m.NothingClub,
  }))
);
const CertificateSection = lazy(() =>
  import("./components/sections/CertificateSection").then((m) => ({
    default: m.CertificateSection,
  }))
);
const FinalCtaSection = lazy(() =>
  import("./components/sections/FinalCtaSection").then((m) => ({
    default: m.FinalCtaSection,
  }))
);

export default function App() {
  const [activeCollection, setActiveCollection] = useState("all");
  const [inspectedProduct, setInspectedProduct] = useState(null);
  const [viewer3DProduct, setViewer3DProduct] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <div className="min-h-screen bg-background font-sans text-primary">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-brass focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-background"
          >
            Skip to main content
          </a>
          <AnnouncementBar />
          <Navbar />

          <Suspense fallback={null}>
            <CartDrawer />
            {viewer3DProduct && (
              <Product3DViewer
                product={viewer3DProduct}
                onClose={() => setViewer3DProduct(null)}
              />
            )}
          </Suspense>

          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            <Hero />
            <BrandPhilosophy />
            <Collections
              activeCollection={activeCollection}
              onSelectCollection={setActiveCollection}
            />
            <ProductCatalog
              activeCollection={activeCollection}
              onSelectCollection={setActiveCollection}
              selectedProduct={inspectedProduct}
              onSelectProduct={setInspectedProduct}
              onView3D={setViewer3DProduct}
            />

            <Suspense fallback={<div className="min-h-[320px] bg-background" />}>
              <UselessGenerator onInspect={setInspectedProduct} />
              <UselessnessMeter />
              <LuxuryReveal onView3D={setViewer3DProduct} />
              <Testimonials />
              <NothingClub />
              <CertificateSection />
              <FinalCtaSection />
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </div>
      </CartProvider>
    </MotionConfig>
  );
}
