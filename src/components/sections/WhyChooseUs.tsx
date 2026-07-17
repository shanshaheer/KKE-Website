import {
  Award,
  BadgeIndianRupee,
  Globe2,
  Handshake,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { COMPANY, WHY_CHOOSE } from "../../lib/constants";
import { fadeUp, staggerContainer } from "../../lib/animations";

const iconMap: Record<string, LucideIcon> = {
  Award,
  ShieldCheck,
  Leaf,
  Sparkles,
  BadgeIndianRupee,
  Truck,
  Globe2,
  HeartHandshake,
  Handshake,
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-brand-charcoal">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(108,171,61,0.18),transparent_45%)]" />
      <div className="section-pad relative mx-auto max-w-7xl py-20 lg:py-28">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-green-light">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              {COMPANY.years} years of reasons to trust us
            </h2>
          </div>
          <p className="max-w-md text-white/60 leading-relaxed lg:text-right">
            Quality systems, fresh supply, and the kind of dependable service that only comes from
            decades on the market floor.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {WHY_CHOOSE.map((item) => {
            const Icon = iconMap[item.icon] ?? Award;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="group rounded-2xl border border-white/8 bg-white/[0.03] p-6 hover:bg-white/[0.07] hover:border-brand-green/35 transition-all duration-300"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green/20 text-brand-green-light transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
