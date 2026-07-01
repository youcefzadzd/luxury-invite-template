"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function getTimeLeft(targetISO) {
  const diff = +new Date(targetISO) - +new Date();
  const clamped = Math.max(diff, 0);
  return {
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

function Unit({ value, label }) {
  return (
    <div className="flex flex-col items-center w-16 sm:w-20">
      <div className="relative w-full aspect-square rounded-lg bg-burgundy text-ivory shadow-card overflow-hidden border border-gold/30 flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="font-serif text-2xl sm:text-3xl"
          >
            {String(value).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-gold-dark">
        {label}
      </span>
    </div>
  );
}

export default function Countdown({ targetDateISO }) {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(getTimeLeft(targetDateISO));
    const id = setInterval(() => setTime(getTimeLeft(targetDateISO)), 1000);
    return () => clearInterval(id);
  }, [targetDateISO]);

  if (!time) return <div className="h-40 bg-ivory" />;

  return (
    <section className="px-6 py-16 bg-ivory text-center">
      <p className="uppercase tracking-[0.3em] text-xs text-gold-dark mb-6">
        Counting down to forever
      </p>
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        <Unit value={time.days} label="Days" />
        <Unit value={time.hours} label="Hours" />
        <Unit value={time.minutes} label="Min" />
        <Unit value={time.seconds} label="Sec" />
      </div>
    </section>
  );
}
