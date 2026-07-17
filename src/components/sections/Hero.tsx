import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { COMPANY } from "../../lib/constants";
import { fadeUp, staggerContainer } from "../../lib/animations";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col overflow-hidden grain">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=2000&q=85"
          alt="Banana plantations"
          className="h-full w-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(47,42,42,0.45)_0%,rgba(47,42,42,0.25)_40%,rgba(47,42,42,0.75)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,rgba(108,171,61,0.25),transparent_55%)]" />
      </div>

      <div className="relative z-10 section-pad mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end pb-10 pt-28 sm:pb-14 sm:pt-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
        >
          <div className="max-w-3xl">
            <motion.p
              variants={fadeUp}
              className="mb-4 text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase text-brand-green-light"
            >
              Maradu · Kochi · Kerala
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-[2.35rem] sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-bold text-white leading-[1.05]"
            >
              Fresh bananas.
              <span className="block text-white/90">Trusted for {COMPANY.years} years.</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-lg text-base sm:text-lg text-white/80 leading-relaxed"
            >
              Wholesale banana merchants at A.U.W.M Market, Maradu — delivering quality produce
              and premium banana chips with the reliability of nearly six decades in trade.
            </motion.p>
            <motion.a
              variants={fadeUp}
              href="#about"
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white transition-colors group"
            >
              Discover our story
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </motion.a>
          </div>

          <motion.div
            variants={fadeUp}
            className="justify-self-start lg:justify-self-end"
          >
            <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md px-8 py-7 sm:px-10 sm:py-9 text-white shadow-2xl">
              <p className="font-display text-7xl sm:text-8xl font-bold leading-none tracking-tight tabular-nums">
                {COMPANY.years}
              </p>
              <p className="mt-2 text-sm sm:text-base font-medium text-white/75 tracking-wide">
                Years of experience
              </p>
              <div className="mt-5 h-px w-full bg-white/20" />
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-brand-green-light font-semibold">
                Since {COMPANY.since}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
