import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "../components/page-parts";
import { Container, CtaButton } from "../components/ui";
import { Reveal, Parallax } from "../components/Reveal";

export const metadata: Metadata = {
  title: "For Wudu — HydroSox Masah-Ready Waterproof Socks",
  description:
    "A waterproof, standing sock engineered to meet the three conditions for masah — so wudu fits your day, wherever you are. Honest about certification.",
};

const CONDITIONS = [
  { n: "01", t: "Fully waterproof", d: "The Porelle® barrier blocks water — the core requirement for wiping over footwear." },
  { n: "02", t: "Covers the ankle", d: "A structured crew height that sits above the ankle, as required." },
  { n: "03", t: "Durable to walk in", d: "Built to hold up over distance without tearing, and to keep its shape." },
];

const DESIGN = [
  { t: "Structured construction", d: "Holds its shape and stands upright when not worn." },
  { t: "Durable & waterproof", d: "Materials relevant to footwear used in ablution." },
  { t: "Built to last", d: "Engineered for long-term durability and performance." },
];

export default function WuduPage() {
  return (
    <main className="bg-paper">
      {/* Serene centered hero */}
      <section className="px-4 pt-24 pb-16 text-center lg:pt-32">
        <Reveal className="mx-auto max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-cobalt">
            For wudu
          </p>
          <h1 className="font-display text-[3rem] font-extrabold leading-[0.95] tracking-tightest text-graphite sm:text-7xl lg:text-[5.5rem]">
            Wipe, and pray.
          </h1>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-mute">
            A waterproof, standing sock engineered to meet the conditions for
            masah — so ablution fits your day, at work, on campus, or travelling.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <CtaButton href="/shop">Shop the sock — from £20</CtaButton>
            <CtaButton href="/technology" variant="ghost">
              The technology
            </CtaButton>
          </div>
        </Reveal>
      </section>

      {/* Wide calm image band */}
      <section className="relative mx-auto h-[52vh] min-h-[340px] max-w-[92rem] overflow-hidden rounded-[2rem]">
        <Parallax amount={60} className="absolute inset-0">
          <div className="absolute inset-[-8%]">
            <Image
              src="/product/hydrosox-6-1.jpg"
              alt="HydroSox socks, fresh and clean"
              fill
              sizes="92vw"
              className="object-cover"
            />
          </div>
        </Parallax>
      </section>

      {/* Vertical numbered timeline — the three conditions */}
      <section className="py-24 lg:py-28">
        <Container className="max-w-3xl">
          <Reveal className="mb-14 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              The wudu question, answered honestly
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
              The three conditions for masah.
            </h2>
          </Reveal>

          <div className="relative">
            <div className="absolute left-[1.35rem] top-3 bottom-3 w-px bg-line sm:left-[1.6rem]" />
            <div className="space-y-10">
              {CONDITIONS.map((c, i) => (
                <Reveal key={c.n} delay={i * 0.08} className="relative flex gap-6">
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cobalt font-display text-sm font-bold text-white sm:h-[3.2rem] sm:w-[3.2rem]">
                    {c.n}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-2xl font-semibold text-graphite">
                      {c.t}
                    </h3>
                    <p className="mt-2 max-w-md text-mute">{c.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-12 rounded-3xl border border-cobalt/20 bg-cobalt/[0.05] p-6 text-center">
            <p className="text-sm leading-relaxed text-graphite">
              <span className="font-semibold">
                Scholarly certification is on the way.
              </span>{" "}
              Until it is issued we make no formal claim — please consult your own
              scholar, as schools of thought vary.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Design points — centered trio */}
      <section className="bg-ink py-24 text-paper">
        <Container>
          <Reveal className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              Thoughtfully designed for wudu
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest lg:text-5xl">
              Structure. Durability. Performance.
            </h2>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-3">
            {DESIGN.map((p, i) => (
              <Reveal
                key={p.t}
                delay={i * 0.08}
                className="rounded-3xl bg-white/[0.04] p-8 text-center ring-1 ring-white/10"
              >
                <h3 className="font-display text-xl font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{p.d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ablution, made simple."
        sub="£20 a pair, or 2 for £34.99. Free UK & GCC shipping — or order via WhatsApp."
      />
    </main>
  );
}
