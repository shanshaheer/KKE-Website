import { motion } from "framer-motion";
import { COMPANY } from "../../lib/constants";
import { fadeUp } from "../../lib/animations";

export function GlobalPresence() {
  return (
    <section id="global" className="relative overflow-hidden bg-brand-charcoal text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(108,171,61,0.2),transparent_50%)]" />
      <div className="section-pad relative mx-auto max-w-7xl py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-green-light">
              From Kochi outward
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Rooted in Maradu.
              <span className="block text-white/70">Ready for wider markets.</span>
            </h2>
            <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-xl">
              We aim to establish K.K.E &amp; Sons as a trusted supplier of premium bananas and
              banana chips — delivering consistent quality and building long-term partnerships
              from Kerala’s wholesale floors to buyers nationwide and beyond.
            </p>
            <ul className="mt-8 space-y-3 text-white/65">
              {[
                "Based at A.U.W.M Market, Maradu · Ernakulam",
                "Wholesale-ready grading & packaging",
                `${COMPANY.years} years of market relationships`,
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-10 backdrop-blur-sm"
          >
            <WorldMapIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WorldMapIllustration() {
  return (
    <svg viewBox="0 0 800 420" className="w-full h-auto" aria-label="Trade reach illustration" role="img">
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6CAB3D" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6CAB3D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="#fff" opacity="0.08">
        <ellipse cx="180" cy="140" rx="70" ry="55" />
        <ellipse cx="280" cy="200" rx="45" ry="70" />
        <ellipse cx="400" cy="150" rx="55" ry="40" />
        <ellipse cx="480" cy="180" rx="90" ry="60" />
        <ellipse cx="560" cy="240" rx="40" ry="55" />
        <ellipse cx="650" cy="280" rx="55" ry="35" />
        <ellipse cx="220" cy="300" rx="50" ry="40" />
      </g>
      <path
        d="M480 220 C420 180, 360 160, 300 200"
        fill="none"
        stroke="#6CAB3D"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        opacity="0.7"
      />
      <path
        d="M480 220 C540 160, 620 140, 680 180"
        fill="none"
        stroke="#A8D672"
        strokeWidth="1.5"
        strokeDasharray="6 6"
        opacity="0.7"
      />
      {/* Kochi hub */}
      <g>
        <circle cx="480" cy="220" r="28" fill="url(#glow)" />
        <circle cx="480" cy="220" r="8" fill="#6CAB3D" />
        <circle cx="480" cy="220" r="3.5" fill="#fff" />
        <text
          x="480"
          y="260"
          textAnchor="middle"
          fill="#A8D672"
          fontSize="13"
          fontFamily="Sora, sans-serif"
          fontWeight="600"
        >
          Kochi · Maradu
        </text>
      </g>
      {[
        [300, 200],
        [680, 180],
        [400, 280],
      ].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill="#A8D672" opacity="0.9" />
        </g>
      ))}
      <text
        x="400"
        y="390"
        textAnchor="middle"
        fill="rgba(255,255,255,0.45)"
        fontSize="13"
        fontFamily="Manrope, sans-serif"
      >
        Connecting Kerala’s banana trade to partners everywhere
      </text>
    </svg>
  );
}
