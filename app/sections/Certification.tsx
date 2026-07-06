import { Container, CtaButton } from "../components/ui";

const CONDITIONS = [
  {
    n: "01",
    t: "Fully waterproof",
    d: "The Porelle® barrier keeps water out — the core condition for wiping over footwear.",
  },
  {
    n: "02",
    t: "Covers the ankle",
    d: "A structured crew height that sits above the ankle, as required.",
  },
  {
    n: "03",
    t: "Durable to walk in",
    d: "Built to hold up over distance without tearing — engineered to keep its shape and stand upright.",
  },
];

export default function Certification() {
  return (
    <section className="bg-paper pb-24">
      <Container>
        <div className="rounded-3xl bg-white p-8 ring-1 ring-line lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
                The wudu question, answered honestly
              </p>
              <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tightest text-graphite lg:text-[3.2rem]">
                Built to meet the three conditions for masah.
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-mute">
                Islamic jurisprudence permits wiping over waterproof footwear
                when three conditions are met. HydroSox is engineered against
                each one.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <CtaButton href="#wudu">See the full masah guide</CtaButton>
              </div>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-mute">
                <span className="font-semibold text-graphite">
                  Scholarly certification is on the way.
                </span>{" "}
                Until it is issued, we make no formal claim and encourage you to
                consult your own scholar — schools of thought vary.
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-1">
              {CONDITIONS.map((c) => (
                <li
                  key={c.n}
                  className="flex gap-5 rounded-2xl border border-line p-5 transition-colors hover:border-cobalt/40"
                >
                  <span className="font-display text-2xl font-bold text-cobalt">
                    {c.n}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-graphite">
                      {c.t}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-mute">
                      {c.d}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
