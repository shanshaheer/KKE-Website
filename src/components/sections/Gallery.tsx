import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbox } from "../ui/Lightbox";
import { GALLERY, VARIETIES } from "../../lib/constants";
import { fadeUp, staggerContainer } from "../../lib/animations";

const FILTERS = ["All", "Chips", "Green", "Ripe", "Wholesale"] as const;
type Filter = (typeof FILTERS)[number];

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<{ src: string; alt: string } | null>(null);

  const items = useMemo(
    () => (filter === "All" ? [...GALLERY] : GALLERY.filter((g) => g.category === filter)),
    [filter]
  );

  return (
    <section id="gallery" className="section-pad py-20 lg:py-28 bg-[#f7f6f2]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-green">
              Products &amp; Gallery
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal">
              Crafted visuals of our trade
            </h2>
          </div>
          <p className="max-w-md text-brand-muted leading-relaxed lg:text-right">
            Green bunches, ripe fruit, and Kerala-style banana chips — photographed for a premium
            brand feel.
          </p>
        </div>

        {/* Editorial variety row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mb-16 grid gap-4 lg:grid-cols-12 lg:gap-5"
        >
          {VARIETIES.map((v, i) => (
            <motion.button
              key={v.id}
              type="button"
              variants={fadeUp}
              onClick={() => setActive({ src: v.image, alt: v.title })}
              className={`group relative overflow-hidden rounded-[1.5rem] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green aspect-[4/5] lg:aspect-auto lg:min-h-[440px] ${
                i === 0 ? "lg:col-span-5" : i === 1 ? "lg:col-span-4" : "lg:col-span-3"
              }`}
            >
              <img
                src={v.image}
                alt={v.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-brand-green-light">
                  {v.subtitle}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed max-w-sm">{v.description}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Chips spotlight band */}
        <div className="mb-14 overflow-hidden rounded-[2rem] bg-brand-charcoal">
          <div className="grid lg:grid-cols-2">
            <button
              type="button"
              className="relative min-h-[280px] lg:min-h-[380px] overflow-hidden group"
              onClick={() =>
                setActive({
                  src: "/images/chips-south-indian.jpg",
                  alt: "Premium banana chips",
                })
              }
            >
              <img
                src="/images/chips-south-indian.jpg"
                alt="Kerala banana chips"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-brand-green-light">
                Signature product
              </p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white">
                Banana chips, done right
              </h3>
              <p className="mt-4 text-white/65 leading-relaxed max-w-md">
                Thin, crisp, and golden — traditional Kerala-style banana chips prepared for retail
                packs and wholesale supply.
              </p>
              <div className="mt-8 flex gap-3">
                <button
                  type="button"
                  onClick={() => setFilter("Chips")}
                  className="rounded-full bg-brand-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-green-dark transition-colors"
                >
                  View chips gallery
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                filter === f
                  ? "bg-brand-charcoal text-white"
                  : "bg-white text-brand-charcoal/70 hover:text-brand-green border border-black/5"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.button
                key={item.src}
                type="button"
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setActive({ src: item.src, alt: item.alt })}
                className={`relative overflow-hidden rounded-2xl bg-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green group ${
                  Boolean((item as { featured?: boolean }).featured) && filter === "All"
                    ? "col-span-2 aspect-[16/11]"
                    : "aspect-[4/5]"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-90" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-brand-charcoal">
                  {item.category}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Lightbox
        src={active?.src ?? null}
        alt={active?.alt ?? ""}
        onClose={() => setActive(null)}
      />
    </section>
  );
}
