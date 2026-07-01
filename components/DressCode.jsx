import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function DressCode({ data }) {
  return (
    <section className="px-6 py-20 bg-ivory">
      <div className="invite-card">
        <Reveal>
          <SectionHeading eyebrow={data.title} title={data.style} />
          <p className="text-center font-body text-charcoal/80 mb-8">{data.description}</p>
          <div className="flex justify-center gap-4 flex-wrap">
            {data.palette.map((c) => (
              <div key={c.hex} className="flex flex-col items-center gap-2">
                <span
                  className="w-10 h-10 rounded-full border border-gold/40 shadow-card"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="text-[10px] uppercase tracking-wide text-charcoal/60">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
