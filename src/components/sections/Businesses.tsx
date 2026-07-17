import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { CHIPS_FEATURES, MERCHANT_FEATURES } from "../../lib/constants";
import { fadeUp, staggerContainer } from "../../lib/animations";

const businesses = [
  {
    title: "Banana Merchant",
    kicker: "Wholesale · Maradu",
    description:
      "Green and ripe bananas traded from Kochi’s A.U.W.M Market — graded for retailers, distributors, and bulk buyers who need consistency every day.",
    image: "/images/bananas-hand.jpg",
    features: MERCHANT_FEATURES,
  },
  {
    title: "Banana Chips",
    kicker: "Manufacturing",
    description:
      "Crisp, traditional banana chips produced with hygienic care — for retail shelves, wholesale orders, and custom packaging needs.",
    image: "/images/chips-south-indian.jpg",
    features: CHIPS_FEATURES,
  },
] as const;

export function Businesses() {
  return (
    <section id="businesses" className="section-pad py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-green">
            Our Businesses
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal">
            Trade &amp; craft under one roof
          </h2>
          <p className="mt-4 text-brand-muted text-lg leading-relaxed">
            From market-fresh bunches to value-added chips — two businesses, one standard of quality.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-8"
        >
          {businesses.map((biz, i) => (
            <motion.article
              key={biz.title}
              variants={fadeUp}
              className={`grid overflow-hidden rounded-[2rem] bg-brand-cream/50 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="relative min-h-[280px] lg:min-h-[420px]">
                <img
                  src={biz.image}
                  alt={biz.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-brand-green">
                  {biz.kicker}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-brand-charcoal">
                  {biz.title}
                </h3>
                <p className="mt-4 text-brand-muted leading-relaxed">{biz.description}</p>
                <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                  {biz.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-brand-charcoal">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green/15">
                        <Check className="h-3 w-3 text-brand-green" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
