import Image from "next/image";
import type { ReactNode } from "react";
import { Container, CtaButton } from "./ui";
import { Reveal, Parallax } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  sub,
  image,
  imageAlt,
  cta = "Shop the sock — from £20",
  ctaHref = "/shop",
  secondary,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  sub: string;
  image: string;
  imageAlt: string;
  cta?: string;
  ctaHref?: string;
  secondary?: { label: string; href: string };
  dark?: boolean;
}) {
  return (
    <section
      className={`relative overflow-hidden ${
        dark ? "bg-ink text-paper" : "bg-paper"
      } pt-14 pb-14 sm:pt-20 lg:pt-24 lg:pb-24`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(0,147,255,0.10),transparent)]"
      />
      <Container className="relative grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-cobalt">
            {eyebrow}
          </p>
          <h1 className="font-display text-[2.7rem] font-extrabold leading-[0.95] tracking-tightest sm:text-6xl lg:text-[4.4rem]">
            {title}
          </h1>
          <p
            className={`mt-6 max-w-md text-lg leading-relaxed ${
              dark ? "text-paper/70" : "text-mute"
            }`}
          >
            {sub}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CtaButton href={ctaHref}>{cta}</CtaButton>
            {secondary && (
              <CtaButton href={secondary.href} variant={dark ? "ghostLight" : "ghost"}>
                {secondary.label}
              </CtaButton>
            )}
          </div>
        </Reveal>

        <Parallax amount={36}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] ring-1 ring-black/5 shadow-[0_40px_80px_-40px_rgba(12,18,32,0.45)]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
        </Parallax>
      </Container>
    </section>
  );
}

export function CtaBand({
  title,
  sub,
  cta = "Shop the sock — from £20",
}: {
  title: string;
  sub: string;
  cta?: string;
}) {
  return (
    <section className="bg-cobalt py-20 text-white lg:py-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Reveal className="flex flex-col items-center gap-5">
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.03] tracking-tightest lg:text-5xl">
            {title}
          </h2>
          <p className="max-w-xl text-lg text-white/85">{sub}</p>
          <a
            href="/shop"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-cobaltDeep transition-transform hover:-translate-y-[1px]"
          >
            {cta}
          </a>
        </Reveal>
      </Container>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  center,
  light,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
        {eyebrow}
      </p>
      <h2
        className={`font-display text-4xl font-bold tracking-tightest lg:text-5xl ${
          light ? "text-paper" : "text-graphite"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-lg ${light ? "text-paper/70" : "text-mute"}`}>
          {sub}
        </p>
      )}
    </Reveal>
  );
}

export function FeatureCards({
  items,
  light,
}: {
  items: { k: string; t: string; d: string }[];
  light?: boolean;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <Reveal
          key={it.t}
          delay={i * 0.08}
          className={`rounded-3xl p-7 ring-1 ${
            light
              ? "bg-white/[0.04] ring-white/10"
              : "bg-white ring-line"
          }`}
        >
          <p className="font-display text-3xl font-bold tracking-tightest text-cobalt">
            {it.k}
          </p>
          <h3
            className={`mt-3 font-display text-lg font-semibold ${
              light ? "text-paper" : "text-graphite"
            }`}
          >
            {it.t}
          </h3>
          <p className={`mt-2 text-sm leading-relaxed ${light ? "text-paper/65" : "text-mute"}`}>
            {it.d}
          </p>
        </Reveal>
      ))}
    </div>
  );
}
