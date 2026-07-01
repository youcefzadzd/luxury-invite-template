"use client";

import { motion } from "framer-motion";

export default function MusicToggle({ playing, onToggle, disabled }) {
  if (disabled) return null;

  return (
    <motion.button
      onClick={onToggle}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      aria-label={playing ? "Pause background music" : "Play background music"}
      className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-burgundy text-ivory shadow-luxury border border-gold/40 flex items-center justify-center"
    >
      <motion.span
        animate={{ rotate: playing ? 360 : 0 }}
        transition={{
          duration: 6,
          repeat: playing ? Infinity : 0,
          ease: "linear",
        }}
        className="text-lg leading-none"
      >
        {playing ? "♫" : "♪"}
      </motion.span>
    </motion.button>
  );
}
