import Reveal from "./Reveal";

export default function Footer({ data }) {
  return (
    <footer className="px-6 py-16 bg-burgundy text-ivory text-center">
      <Reveal>
        <p className="font-display text-4xl mb-3">{data.monogram}</p>
        <p className="font-body italic text-ivory/80 mb-2">{data.note}</p>
        {data.hashtag && (
          <p className="text-xs uppercase tracking-[0.3em] text-gold-light">{data.hashtag}</p>
        )}
      </Reveal>
    </footer>
  );
}
