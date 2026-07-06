import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

const PROOF = [
  { k: "100%", v: "Waterproof — Porelle® membrane" },
  { k: "3-layer", v: "Knit · membrane · liner" },
  { k: "Lightweight", v: "All-day, breathable comfort" },
  { k: "£ / AED", v: "Ships across UK & the Gulf" },
];

export default function ProofStrip() {
  return (
    <section className="border-y border-line bg-paper">
      <Container className="grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
        {PROOF.map((p, i) => (
          <div key={i} className="px-2 py-8 lg:px-8 lg:first:pl-0">
            <Reveal delay={i * 0.08} className="flex flex-col gap-1">
              <span className="font-display text-2xl font-bold tracking-tightest text-graphite lg:text-3xl">
                {p.k}
              </span>
              <span className="text-sm leading-snug text-mute">{p.v}</span>
            </Reveal>
          </div>
        ))}
      </Container>
    </section>
  );
}
