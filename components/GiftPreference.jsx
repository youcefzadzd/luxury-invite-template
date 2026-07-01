import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function GiftPreference({ data }) {
  const hasRegistry = Boolean(data.registry?.url);
  const hasBank = Boolean(data.bankTransfer?.iban);

  return (
    <section className="px-6 py-20 bg-beige-light">
      <div className="invite-card">
        <Reveal>
          <SectionHeading eyebrow="With Love" title={data.title} />
          <p className="text-center font-body text-charcoal/80 mb-8">{data.message}</p>

          {(hasRegistry || hasBank) && (
            <div className="grid gap-4 sm:grid-cols-2">
              {hasRegistry && (
                <a
                  href={data.registry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg border border-gold/30 bg-ivory p-5 text-center shadow-card hover:shadow-luxury transition-shadow"
                >
                  <p className="font-serif text-burgundy">
                    {data.registry.label || "Gift Registry"}
                  </p>
                </a>
              )}
              {hasBank && (
                <div className="rounded-lg border border-gold/30 bg-ivory p-5 text-center shadow-card">
                  <p className="font-serif text-burgundy mb-1">Bank Transfer</p>
                  {data.bankTransfer.accountName && (
                    <p className="text-sm text-charcoal/70">{data.bankTransfer.accountName}</p>
                  )}
                  {data.bankTransfer.bankName && (
                    <p className="text-sm text-charcoal/70">{data.bankTransfer.bankName}</p>
                  )}
                  <p className="text-sm text-charcoal/70 tracking-wider">
                    {data.bankTransfer.iban}
                  </p>
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
