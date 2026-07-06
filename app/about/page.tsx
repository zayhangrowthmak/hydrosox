import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "../components/page-parts";
import { Container } from "../components/ui";
import { Reveal, Parallax } from "../components/Reveal";

export const metadata: Metadata = {
  title: "About — HydroSox",
  description:
    "HydroSox is a UK brand engineering the ultimate waterproof sock — built through years of dedication, with a people-over-profit mission and real charitable partnerships.",
};

const VALUES = [
  { t: "Excellence without compromise", d: "Years of prototyping and field testing — until it exceeded expectations." },
  { t: "Innovation-led design", d: "Continuous improvement through research, built around the Porelle® membrane." },
  { t: "Inclusivity", d: "For outdoor athletes, commuters, workers and Muslim consumers alike." },
  { t: "People over profit", d: "Profit sustains the mission — it isn't the mission." },
];

export default function AboutPage() {
  return (
    <main className="bg-paper">
      {/* Big-type editorial hero */}
      <section className="pt-20 pb-12 lg:pt-28">
        <Container>
          <Reveal className="max-w-5xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              About HydroSox
            </p>
            <h1 className="font-display text-[2.9rem] font-extrabold leading-[0.98] tracking-tightest text-graphite sm:text-6xl lg:text-[5rem]">
              We set out to engineer the ultimate waterproof sock —{" "}
              <span className="text-cobalt">and refused to settle.</span>
            </h1>
          </Reveal>
        </Container>
      </section>

      {/* Wide parallax image band */}
      <section className="relative h-[60vh] min-h-[380px] overflow-hidden">
        <Parallax amount={70} className="absolute inset-0">
          <div className="absolute inset-[-8%]">
            <Image
              src="/product/hydro-socks-2-1.jpg"
              alt="Wearing HydroSox outdoors"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Parallax>
      </section>

      {/* Story — zig-zag */}
      <section className="py-24 lg:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              Built through years of dedication
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-[3rem]">
              We didn&apos;t settle for good enough.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mute">
              HydroSox began with a widely-felt problem: no truly reliable,
              comfortable, versatile waterproof sock existed. So we kept going —
              countless prototypes, field trials across every condition, and the
              adoption of the Porelle® membrane — until we could proudly stand
              behind the product. We&apos;re still improving.
            </p>
          </Reveal>
          <Parallax amount={40}>
            <div className="relative aspect-square w-full overflow-hidden rounded-[2rem] ring-1 ring-line">
              <Image
                src="/product/hydro-socks-5.jpg"
                alt="HydroSox socks in a stream"
                fill
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
            </div>
          </Parallax>
        </Container>
      </section>

      {/* Pull quote */}
      <section className="bg-ink py-24 text-paper lg:py-32">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="font-display text-3xl font-bold leading-[1.15] tracking-tightest sm:text-4xl lg:text-5xl">
              &ldquo;We built this company on a simple belief:{" "}
              <span className="text-cobalt">people matter more than profit.</span>
              &rdquo;
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Values — numbered list */}
      <section className="py-24">
        <Container>
          <Reveal className="mb-12 max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              What we stand for
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
              Our values.
            </h2>
          </Reveal>
          <div className="divide-y divide-line">
            {VALUES.map((v, i) => (
              <Reveal
                key={v.t}
                delay={i * 0.06}
                className="grid gap-2 py-7 sm:grid-cols-[6rem_1fr] sm:gap-8"
              >
                <span className="font-display text-3xl font-extrabold tracking-tightest text-cobalt/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-graphite">
                    {v.t}
                  </h3>
                  <p className="mt-1 text-mute">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Impact */}
      <section className="bg-paper pb-24">
        <Container>
          <Reveal className="mb-10 max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              People over profit
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
              Building something bigger with it.
            </h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { t: "The Fair Group", d: "Widening access to mental-health support and neuro-diagnostic services across communities." },
              { t: "Humanity Welfare Trust", d: "Humanitarian projects supporting vulnerable communities worldwide." },
            ].map((p, i) => (
              <Reveal
                key={p.t}
                delay={i * 0.08}
                className="rounded-3xl bg-white p-8 ring-1 ring-line"
              >
                <h3 className="font-display text-xl font-semibold text-graphite">
                  {p.t}
                </h3>
                <p className="mt-2 text-mute">{p.d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <p className="text-sm text-mute">
              Registered in Mayfair, London · info@hydrosox.com · Porelle® is a
              registered trademark of PIL Membranes.
            </p>
          </Reveal>
        </Container>
      </section>

      <CtaBand
        title="Join the journey — dry feet included."
        sub="From £20 a pair. Free UK & GCC shipping and a secure checkout."
      />
    </main>
  );
}
