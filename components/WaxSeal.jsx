"use client";

export default function WaxSeal({ monogram = "A & Y", size = 84 }) {
  return (
    <div
      className="relative rounded-full flex items-center justify-center"
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 35% 30%, rgb(var(--color-burgundy-light)) 0%, rgb(var(--color-burgundy)) 55%, rgb(var(--color-burgundy-dark)) 100%)",
        boxShadow:
          "inset 0 2px 6px rgba(0,0,0,0.35), 0 6px 14px rgba(0,0,0,0.4)",
      }}
    >
      <div className="absolute inset-[6px] rounded-full border border-gold/50" />
      <span
        className="inline-block font-display text-gold-light leading-none text-center px-1"
        style={{ fontSize: size * 0.3, width: size * 0.72 }}
      >
        {monogram}
      </span>
    </div>
  );
}
