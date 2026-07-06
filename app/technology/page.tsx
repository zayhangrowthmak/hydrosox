import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "../components/page-parts";
import { Container, CtaButton } from "../components/ui";
import { Reveal, Parallax } from "../components/Reveal";

export const metadata: Metadata = {
  title: "Technology — Porelle® Membrane & 3-Layer Build | HydroSox",
  description:
    "How HydroSox stays waterproof and breathable: a 40-year-heritage Porelle® microporous membrane sealed inside a durable 3-layer construction.",
};

const LAYERS = [
  { n: "01", t: "Outer knit", d: "Abrasion-resistant face with a water-shedding finish — it takes the daily beating." },
  { n: "02", t: "Porelle® membrane", d: "Blocks liquid water, releases vapour. 100% waterproof, still breathable. PFOA-free." },
  { n: "03", t: "Mesh liner", d: "Soft, moisture-wicking layer so feet stay dry from the inside too." },
];

const SPECS = [
  ["Waterproofing", "100% — Porelle® membrane"],
  ["Breathability", "Vapour-permeable microporous film"],
  ["Membrane heritage", "40+ years — PIL Membranes"],
  ["Construction", "3-layer bonded"],
  ["Chemistry", "PFOA-free"],
  ["Structure", "Stands upright, holds shape"],
];

export default function TechnologyPage() {
  return (
    <main className="bg-ink text-paper">
      {/* Dark technical hero */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,147,255,0.14),transparent)]"
        />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              The technology
            </p>
            <h1 className="font-display text-[3rem] font-extrabold leading-[0.94] tracking-tightest sm:text-6xl lg:text-[4.6rem]">
              The part you&apos;ll{" "}
              <span className="text-cobalt">never see.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-paper/70">
              Everything that keeps you dry is invisible — a Porelle® membrane
              sealed inside a three-layer build.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["100% waterproof", "Breathable", "PFOA-free"].map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-paper/15 px-3 py-1.5 text-xs font-semibold text-paper/80"
                >
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
          <Parallax amount={30}>
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/exploded/frame-099.jpg"
                alt="HydroSox sock exploded into three layers"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 50vw"
                className="object-contain"
              />
            </div>
          </Parallax>
        </Container>
      </section>

      {/* Membrane — big statement on light inset */}
      <section className="bg-paper py-24 text-graphite lg:py-32">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              The Porelle® membrane
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tightest lg:text-6xl">
              Blocks liquid.
              <br />
              Releases vapour.
            </h2>
            <p className="mt-6 max-w-md text-lg text-mute">
              Its pores are far too small for liquid water to pass — yet large
              enough to let sweat vapour escape. That&apos;s how HydroSox is 100%
              waterproof and still breathes.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["100%", "Waterproof"],
              ["40 yrs", "Membrane heritage"],
              ["3", "Bonded layers"],
              ["0", "PFOA"],
            ].map(([k, v], i) => (
              <Reveal
                key={v}
                delay={i * 0.07}
                className="rounded-3xl bg-white p-7 ring-1 ring-line"
              >
                <p className="font-display text-4xl font-extrabold tracking-tightest text-cobalt">
                  {k}
                </p>
                <p className="mt-1 text-sm text-mute">{v}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Three layers — horizontal strip */}
      <section className="py-24 lg:py-28">
        <Container>
          <Reveal className="mb-12 max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              Three layers, one dry foot
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest lg:text-5xl">
              Waterproofing, without the bulk.
            </h2>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-3xl bg-paper/10 lg:grid-cols-3">
            {LAYERS.map((l, i) => (
              <Reveal key={l.n} delay={i * 0.1} className="bg-ink p-8">
                <span className="font-display text-6xl font-extrabold tracking-tightest text-cobalt/30">
                  {l.n}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold">{l.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{l.d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Spec sheet */}
      <section className="bg-paper py-24 text-graphite">
        <Container>
          <Reveal className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              Spec sheet
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest lg:text-5xl">
              Engineered against every objection.
            </h2>
          </Reveal>
          <Reveal className="divide-y divide-line overflow-hidden rounded-3xl ring-1 ring-line">
            {SPECS.map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between gap-4 bg-white px-6 py-5"
              >
                <span className="text-sm font-semibold uppercase tracking-wide text-mute">
                  {k}
                </span>
                <span className="text-right font-display text-lg font-semibold text-graphite">
                  {v}
                </span>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      <CtaBand
        title="Now you've seen inside."
        sub="Everything that membrane makes possible — on the trail and in ablution. From £20 a pair."
      />
    </main>
  );
}
