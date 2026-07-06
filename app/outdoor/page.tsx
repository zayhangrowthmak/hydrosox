import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "../components/page-parts";
import { Container, CtaButton } from "../components/ui";
import { Reveal, Parallax } from "../components/Reveal";

export const metadata: Metadata = {
  title: "For the Outdoors — HydroSox Waterproof Socks",
  description:
    "Lightweight, waterproof and breathable socks for hikers, cyclists, anglers and trail runners. Cross rivers, beat the rain, keep your feet dry.",
};

const ACTIVITIES = [
  { n: "01", t: "Hiking & trails", d: "Bogs, stream crossings, wet grass — feet stay dry mile after mile." },
  { n: "02", t: "Cycling & commuting", d: "Ride through the downpour and arrive with dry feet." },
  { n: "03", t: "Fishing & wild swimming", d: "In and out of the water without the soggy aftermath." },
  { n: "04", t: "Everyday, all weather", d: "Unpredictable British weather? You'll barely notice it." },
];

export default function OutdoorPage() {
  return (
    <main className="bg-paper">
      {/* Full-bleed immersive hero */}
      <section className="relative flex h-[92vh] min-h-[560px] items-end overflow-hidden">
        <Parallax amount={70} className="absolute inset-0 -z-0">
          <div className="absolute inset-[-8%]">
            <Image
              src="/product/hydro-socks-2-1.jpg"
              alt="Wearing HydroSox outdoors on a fence"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/40" />
        <Container className="relative z-10 pb-16">
          <Reveal className="max-w-2xl text-paper">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-white/80">
              For the outdoors
            </p>
            <h1 className="font-display text-[3.2rem] font-extrabold leading-[0.92] tracking-tightest sm:text-7xl lg:text-[5.5rem]">
              Wet ground.
              <br />
              Dry feet.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-white/85">
              Built for adventurers — hikers, cyclists, anglers and trail
              runners. Lightweight waterproofing that actually breathes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton href="/shop">Shop the sock — from £20</CtaButton>
              <CtaButton href="/technology" variant="ghostLight">
                How it works
              </CtaButton>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Big centered statement */}
      <section className="py-24 lg:py-32">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tightest text-graphite sm:text-5xl lg:text-6xl">
              Boots too heavy. Ordinary socks too soggy.{" "}
              <span className="text-cobalt">HydroSox is the in-between.</span>
            </h2>
          </Reveal>
        </Container>
      </section>

      {/* Full-bleed proof band */}
      <section className="relative h-[70vh] min-h-[440px] overflow-hidden">
        <Parallax amount={60} className="absolute inset-0">
          <div className="absolute inset-[-8%]">
            <Image
              src="/product/hydro-socks-5.jpg"
              alt="HydroSox socks resting in a stream, still dry"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        <Container className="relative flex h-full items-center">
          <Reveal className="max-w-md text-paper">
            <p className="font-display text-3xl font-bold leading-tight tracking-tightest sm:text-4xl">
              A stream. A downpour. A bad forecast.
            </p>
            <p className="mt-4 text-white/85">
              The Porelle® barrier keeps water out when you&apos;re caught out —
              and breathes so feet don&apos;t cook on the climb.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Activities — staggered asymmetric */}
      <section className="py-24">
        <Container>
          <Reveal className="mb-12 max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              Where they earn their keep
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
              One sock. Every adventure.
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {ACTIVITIES.map((a, i) => (
              <Reveal
                key={a.n}
                delay={i * 0.06}
                className={i % 2 === 1 ? "sm:mt-14" : ""}
              >
                <div className="rounded-3xl border border-line bg-white p-8 transition-colors hover:border-cobalt/40">
                  <span className="font-display text-5xl font-extrabold tracking-tightest text-cobalt/20">
                    {a.n}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-graphite">
                    {a.t}
                  </h3>
                  <p className="mt-2 text-mute">{a.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Your next outing stays dry."
        sub="Pack a pair — or two. Free UK & GCC shipping and a secure checkout."
      />
    </main>
  );
}
