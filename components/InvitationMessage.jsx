import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function InvitationMessage({ data }) {
  return (
    <section className="px-6 py-20 bg-beige-light">
      <div className="invite-card">
        <Reveal>
          <SectionHeading eyebrow="The Invitation" title={data.heading} />
          <p className="font-body text-lg leading-relaxed text-center text-charcoal/90 text-balance">
            {data.body}
          </p>
          <p className="mt-8 text-center font-display text-3xl text-burgundy">
            {data.signature}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
