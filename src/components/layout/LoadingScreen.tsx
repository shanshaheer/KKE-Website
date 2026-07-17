import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { logoImg } from "../../lib/constants";

export function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white"
        >
          <motion.img
            src={logoImg}
            alt="K.K.E & Sons"
            className="h-32 w-auto sm:h-36"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          />
          <motion.p
            className="mt-6 font-display text-4xl font-bold text-brand-green tabular-nums"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
          >
            57
          </motion.p>
          <motion.p
            className="mt-1 text-xs font-semibold tracking-[0.25em] uppercase text-brand-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            Years of trust
          </motion.p>
          <motion.div
            className="mt-8 h-0.5 w-28 overflow-hidden rounded-full bg-brand-cream"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="h-full bg-brand-green"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.15, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
