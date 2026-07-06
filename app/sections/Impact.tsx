import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

export default function Impact() {
  return (
    <section className="bg-ink py-24 text-paper">
      <Container className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
            People over profit
          </p>
          <h2 className="font-display text-4xl font-bold leading-[1.03] tracking-tightest lg:text-[3.4rem]">
            We built a sock. We&apos;re building something bigger with it.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-paper/70">
            Profit sustains the mission — it isn&apos;t the mission. A share of
            what we make backs partners working on the things that matter.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="grid gap-4">
          <div className="rounded-2xl border border-paper/10 bg-paper/[0.03] p-6">
            <h3 className="font-display text-xl font-semibold">The Fair Group</h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/60">
              Widening access to mental-health support and neuro-diagnostic
              services across communities.
            </p>
          </div>
          <div className="rounded-2xl border border-paper/10 bg-paper/[0.03] p-6">
            <h3 className="font-display text-xl font-semibold">
              Humanity Welfare Trust
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/60">
              Humanitarian projects supporting vulnerable communities worldwide.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
