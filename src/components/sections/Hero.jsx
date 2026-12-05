import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { PRODUCTS } from "../../data/products";
import { createScrollContext } from "../../utils/gsapConfig";
import { formatPrice } from "../../utils/formatters";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { LuxuryVisual } from "../common/LuxuryVisual";

export function Hero() {
  const heroRef = useRef(null);
  const featured = PRODUCTS[0]; // USL-001 Bottled Silence

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  useEffect(() => {
    return createScrollContext(heroRef, (gsap) => {
      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      });
    });
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden border-b border-border bg-background px-6 py-16 lg:px-10 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-6 flex flex-wrap items-center gap-3">
            <Badge accent="brass">Maison USELESS™ • Permanent Archive</Badge>
            <Badge accent="olive">0% Utility Certified</Badge>
          </div>

          <h1 className="hero-stagger hero-display text-primary">
            NOTHING ORDINARY.
            <br />
            <span className="text-brass">NOTHING NECESSARY.</span>
          </h1>

          <p className="hero-stagger mt-7 max-w-xl text-sm font-normal leading-relaxed text-[#5F5E53] sm:text-base">
            Welcome to <span className="font-semibold text-primary">USELESS™</span>—an
            independent luxury maison crafting numbered, museum-grade objects
            engineered to solve no problem whatsoever.
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <a href="#catalogue">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowDownRight className="h-4 w-4" />}
              >
                Explore Catalogue
              </Button>
            </a>
            <a href="#generator">
              <Button variant="outline" size="lg">
                Let Nothing Choose
              </Button>
            </a>
          </div>
        </div>

        {/* Featured Object: Bottled Silence */}
        <motion.div style={{ y: imageY }} className="hero-stagger lg:col-span-5">
          <div className="border border-border bg-surface p-4 shadow-sm">
            <LuxuryVisual
              type={featured.visualType}
              src={featured.image}
              aspect="editorial"
              eager
              alt={featured.alt || `${featured.brand} ${featured.name}`}
              className="border border-border"
            />
            <div className="mt-4 flex items-center justify-between gap-4 px-1">
              <div>
                <p className="tabular-nums text-[11px] font-bold uppercase tracking-widest text-brass">
                  {featured.brand} • {featured.id}
                </p>
                <p className="mt-0.5 text-base font-semibold text-primary">
                  {featured.name}
                </p>
              </div>
              <p className="tabular-nums text-lg font-extrabold text-primary">
                {formatPrice(featured.price)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
