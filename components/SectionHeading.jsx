export default function SectionHeading({ eyebrow, title }) {
  return (
    <div className="text-center mb-8">
      {eyebrow && (
        <p className="uppercase tracking-[0.3em] text-xs text-gold-dark font-body mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl md:text-4xl text-burgundy mb-3">{title}</h2>
      <div className="ornament" />
    </div>
  );
}
