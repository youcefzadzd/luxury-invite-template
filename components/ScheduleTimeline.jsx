"use client";

import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function ScheduleTimeline({ items }) {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    let ctx;
    let mounted = true;

    (async () => {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger);

      if (!mounted) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top",
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              end: "bottom 85%",
              scrub: 0.6,
            },
          }
        );
      }, containerRef);
    })();

    return () => {
      mounted = false;
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section className="px-6 py-20 bg-ivory">
      <SectionHeading eyebrow="The Day" title="Schedule" />
      <div ref={containerRef} className="relative invite-card mt-4">
        <div className="absolute left-[11px] top-0 bottom-0 w-px bg-gold/25" />
        <div
          ref={lineRef}
          className="absolute left-[11px] top-0 bottom-0 w-px bg-burgundy"
          style={{ transform: "scaleY(0)" }}
        />

        <ul className="space-y-10">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <li className="relative pl-10">
                <span className="absolute left-[4px] top-1.5 w-3.5 h-3.5 rounded-full bg-gold border-2 border-ivory shadow-card" />
                <p className="text-xs uppercase tracking-[0.25em] text-gold-dark mb-1">
                  {item.time}
                </p>
                <h3 className="font-serif text-xl text-burgundy mb-1">{item.title}</h3>
                <p className="font-body text-charcoal/80">{item.description}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
