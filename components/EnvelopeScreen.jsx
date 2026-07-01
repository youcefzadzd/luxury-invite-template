"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import WaxSeal from "./WaxSeal";

/**
 * Full-screen envelope with a wax seal. Tap/click to break the seal,
 * flip the flap open and reveal the site underneath.
 * Stages: idle -> breaking -> opening -> done
 */
export default function EnvelopeScreen({ data, onOpen }) {
  const [stage, setStage] = useState("idle");
  const monogram = data.envelope.monogramFallback;

  function handleTap() {
    if (stage !== "idle") return;
    setStage("breaking");
    setTimeout(() => setStage("opening"), 550);
    setTimeout(() => {
      setStage("done");
      onOpen();
    }, 1650);
  }

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-beige px-6 overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgb(var(--color-gold) / 0.12), transparent 65%)",
            }}
          />

          <div
            role="button"
            tabIndex={0}
            aria-label={data.envelope.tapText}
            onClick={handleTap}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleTap()}
            className="relative z-10 w-full max-w-[320px] cursor-pointer select-none"
          >
            <div
              className="relative aspect-[3/4] rounded-md shadow-luxury border border-gold/30 overflow-hidden"
              style={{ perspective: "1200px" }}
            >
              {/* Pocket / envelope body */}
              <div className="absolute inset-0 bg-gradient-to-b from-beige-light to-beige-dark" />

              {/* Invitation card, slides up from the pocket */}
              <motion.div
                className="absolute left-1/2 top-[16%] w-[84%] h-[76%] bg-ivory rounded-sm shadow-md border border-gold/20 flex flex-col items-center justify-center px-4 text-center z-10"
                style={{ x: "-50%" }}
                animate={
                  stage === "opening"
                    ? { y: "-34%", opacity: 1 }
                    : { y: 0, opacity: 1 }
                }
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              >
                <p className="w-full font-display text-4xl text-burgundy break-words">{monogram}</p>
                <p className="w-full mt-3 text-[10px] tracking-[0.3em] uppercase text-gold-dark">
                  {data.envelope.subText}
                </p>
              </motion.div>

              {/* Front flap */}
              <motion.div
                className="absolute inset-x-0 top-0 h-[48%] origin-top z-20"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  background:
                    "linear-gradient(160deg, rgb(var(--color-beige-light)) 0%, rgb(var(--color-beige-dark)) 100%)",
                  transformStyle: "preserve-3d",
                }}
                animate={{
                  rotateX: stage === "opening" ? -175 : 0,
                }}
                transition={{ duration: 0.9, ease: [0.6, 0.04, 0.2, 0.96] }}
              />

              {/* Wax seal, sits on the flap tip */}
              {stage !== "opening" && (
                <motion.div
                  className="absolute left-1/2 top-[42%] z-30"
                  style={{ x: "-50%", y: "-50%" }}
                  animate={
                    stage === "breaking"
                      ? { scale: [1, 1.12, 0.2], rotate: [0, -6, 40], opacity: [1, 1, 0] }
                      : { scale: 1, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.5, times: [0, 0.4, 1] }}
                >
                  <WaxSeal monogram={monogram} />
                </motion.div>
              )}
            </div>
          </div>

          <motion.p
            className="absolute bottom-14 left-0 right-0 text-center text-charcoal/70 tracking-[0.35em] text-xs uppercase"
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          >
            {stage === "idle" ? data.envelope.tapText : ""}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
