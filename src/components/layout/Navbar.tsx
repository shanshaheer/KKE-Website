import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, logoImg } from "../../lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_0_rgba(47,42,42,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="section-pad mx-auto flex max-w-7xl items-center justify-between py-3 lg:py-4">
        <a
          href="#home"
          className="relative z-10 flex items-center"
          onClick={() => setOpen(false)}
        >
          <img
            src={logoImg}
            alt="K.K.E & Sons"
            className="h-14 w-auto sm:h-16 object-contain"
          />
        </a>

        <ul className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`px-3.5 py-2 text-[13px] font-medium tracking-wide rounded-full transition-colors ${
                  scrolled
                    ? "text-brand-charcoal/80 hover:text-brand-green hover:bg-brand-cream"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`lg:hidden relative z-10 rounded-lg p-2 transition-colors ${
            scrolled || open ? "text-brand-charcoal" : "text-white"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden border-t border-black/5 bg-white"
          >
            <ul className="section-pad flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-brand-charcoal hover:bg-brand-cream hover:text-brand-green"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
