import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function LocationMap({ data }) {
  return (
    <section className="px-6 py-20 bg-beige-light">
      <div className="invite-card">
        <Reveal>
          <SectionHeading eyebrow="Join Us At" title={data.venueName} />
          <p className="text-center font-body text-charcoal/80 mb-6">{data.address}</p>
          <div className="rounded-lg overflow-hidden shadow-luxury border border-gold/30 aspect-[4/3]">
            <iframe
              title="Venue location"
              src={data.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex justify-center mt-6">
            <a
              href={data.mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-burgundy text-ivory text-sm tracking-wide uppercase hover:bg-burgundy-dark transition-colors"
            >
              Get Directions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
