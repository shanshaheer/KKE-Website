import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { COMPANY, TESTIMONIALS } from "../../lib/constants";
import { fadeUp, staggerContainer } from "../../lib/animations";

export function Testimonials() {
  return (
    <section className="section-pad py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-green">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal">
            Trusted across {COMPANY.city}’s trade
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-5 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <motion.blockquote
              key={t.name}
              variants={fadeUp}
              className="relative flex flex-col rounded-[1.75rem] bg-brand-cream/60 p-7 sm:p-8"
            >
              <Quote className="h-7 w-7 text-brand-green/35 mb-4" aria-hidden />
              <p className="flex-1 text-brand-muted leading-relaxed">“{t.quote}”</p>
              <footer className="mt-6 pt-4 border-t border-brand-charcoal/8">
                <cite className="not-italic font-display font-semibold text-brand-charcoal">
                  {t.name}
                </cite>
                <p className="text-sm text-brand-green mt-0.5">{t.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
