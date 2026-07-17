import { motion } from "framer-motion";
import { COMPANY, VALUES } from "../../lib/constants";
import { fadeUp, staggerContainer } from "../../lib/animations";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-brand-cream/70">
      {/* Giant heritage watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 top-8 select-none font-display text-[12rem] sm:text-[16rem] lg:text-[20rem] font-bold leading-none text-brand-green/[0.07]"
      >
        {COMPANY.years}
      </div>

      <div className="section-pad relative mx-auto max-w-7xl py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-green">
              About Us
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal leading-tight">
              A Kochi legacy in banana trade
            </h2>
            <p className="mt-5 text-brand-muted text-base sm:text-lg leading-relaxed">
              {COMPANY.legalName} operates from near the Agricultural Urban Wholesale Market
              (A.U.W.M) in Maradu, Ernakulam — one of Kerala’s most important hubs for fresh
              banana wholesale.
            </p>

            <div className="mt-10 flex items-end gap-4 border-l-4 border-brand-green pl-5">
              <div>
                <p className="font-display text-5xl sm:text-6xl font-bold text-brand-green tabular-nums leading-none">
                  {COMPANY.years}
                </p>
                <p className="mt-2 text-sm font-medium text-brand-charcoal">
                  years serving growers, retailers &amp; partners
                </p>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[1.75rem]"
            >
              <img
                src="/images/green-tree.jpg"
                alt="Green bananas growing on the tree"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/50 to-transparent" />
              <p className="absolute bottom-5 left-6 text-sm font-medium text-white/90">
                Green bunches · Ripe fruit · Banana chips
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-4"
            >
              <motion.div variants={fadeUp} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-brand-green">Mission</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                  Supply fresh, well-graded bananas and premium banana chips with integrity —
                  the same promise we’ve kept for {COMPANY.years} years.
                </p>
              </motion.div>
              <motion.div variants={fadeUp} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-brand-green">Vision</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                  Grow as Kerala’s trusted banana house — from Maradu’s wholesale floors to
                  partners across India and beyond.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-brand-charcoal/5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {VALUES.map((item) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              className="bg-white p-6 sm:p-7 hover:bg-brand-cream/80 transition-colors"
            >
              <h4 className="font-display text-sm font-semibold text-brand-charcoal">
                {item.title}
              </h4>
              <p className="mt-2 text-sm text-brand-muted leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
