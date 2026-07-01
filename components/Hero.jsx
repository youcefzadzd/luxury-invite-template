"use client";

import { motion } from "framer-motion";

export default function Hero({ data }) {
  const { couple, event, families } = data;
  const names =
    couple.order?.[0] === "bride"
      ? [couple.brideName, couple.groomName]
      : [couple.groomName, couple.brideName];
  const hasFamilies = families?.groomFamily || families?.brideFamily;

  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 py-24 text-center bg-gradient-to-b from-beige-light via-ivory to-ivory overflow-hidden">
      <motion.div
        className="absolute top-10 w-48 h-48 rounded-full bg-gold/10 blur-2xl pointer-events-none"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="uppercase tracking-[0.35em] text-xs text-gold-dark mb-6"
      >
        {event.tagline}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.15 }}
        className="font-display text-6xl sm:text-7xl text-burgundy leading-tight"
      >
        {names[0]}
        <span className="block text-3xl sm:text-4xl text-gold my-1 font-serif italic">
          &amp;
        </span>
        {names[1]}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="ornament my-6 w-48"
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="font-body italic text-lg text-charcoal/80 mb-2"
      >
        {event.invitationLine}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="font-serif text-2xl text-charcoal tracking-wide"
      >
        {event.displayDay}, {event.displayDate}
        {event.displayTime ? ` · ${event.displayTime}` : ""}
      </motion.p>

      {hasFamilies && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-6 space-y-1"
        >
          {families.groomFamily && (
            <p className="font-body italic text-sm text-charcoal/70">
              {families.groomFamily}
            </p>
          )}
          {families.brideFamily && (
            <p className="font-body italic text-sm text-charcoal/70">
              {families.brideFamily}
            </p>
          )}
        </motion.div>
      )}
    </section>
  );
}
