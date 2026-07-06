"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

type IconName =
  | "mountain"
  | "droplet"
  | "wind"
  | "structure"
  | "shield-drop"
  | "shield-check";

type Point = { icon: IconName; label: string; desc: string };

type CardData = {
  id: string;
  variant: "outdoor" | "wudu" | "cert";
  eyebrow: string;
  title: string;
  intro: string;
  points?: Point[];
  cta: string;
  href: string;
  image?: string;
};

const CARDS: CardData[] = [
  {
    id: "outdoor",
    variant: "outdoor",
    eyebrow: "For the outdoors",
    title: "Wet ground, dry feet.",
    intro: "Built for adventurers — hikers, cyclists, anglers and trail runners.",
    points: [
      {
        icon: "mountain",
        label: "Trail-tough",
        desc: "Reinforced heel and toe take on rocky paths and long miles.",
      },
      {
        icon: "droplet",
        label: "Dry through rivers & rain",
        desc: "The waterproof barrier keeps feet dry crossing streams or caught out.",
      },
      {
        icon: "wind",
        label: "Breathable on the climb",
        desc: "Vents heat and sweat so feet stay comfortable all day.",
      },
    ],
    cta: "Explore the outdoor case",
    href: "#shop",
    image: "/product/hydro-socks-2-1.jpg",
  },
  {
    id: "wudu",
    variant: "wudu",
    eyebrow: "For wudu",
    title: "Wipe, and pray.",
    intro: "Thoughtfully designed for ablution — with structure, durability and waterproof performance.",
    points: [
      {
        icon: "structure",
        label: "Structured construction",
        desc: "Holds its shape and stands upright when not worn.",
      },
      {
        icon: "shield-drop",
        label: "Durable & waterproof",
        desc: "Built with materials relevant to footwear used in ablution.",
      },
      {
        icon: "shield-check",
        label: "Built to last",
        desc: "Engineered for long-term durability and performance.",
      },
    ],
    cta: "See the masah case",
    href: "#shop",
    image: "/product/hydrosox-3-3.jpg",
  },
  {
    id: "masah",
    variant: "cert",
    eyebrow: "The wudu question, answered honestly",
    title: "Built to meet the three conditions for masah.",
    intro: "Islamic jurisprudence permits wiping over waterproof footwear when three conditions are met. HydroSox is engineered against each one.",
    cta: "See the full masah guide",
    href: "#shop",
  },
];

const CONDITIONS = [
  { n: "01", t: "Fully waterproof", d: "The Porelle® barrier keeps water out." },
  { n: "02", t: "Covers the ankle", d: "A structured crew height that sits above the ankle." },
  { n: "03", t: "Durable to walk in", d: "Holds up over distance and keeps its shape." },
];

function Icon({ name }: { name: IconName }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "mountain":
      return (
        <svg {...common}>
          <path d="M3 20l6-11 3.5 6 2-3L21 20z" />
          <circle cx="8" cy="6" r="1.4" />
        </svg>
      );
    case "droplet":
      return (
        <svg {...common}>
          <path d="M12 3c3.4 4.4 5.4 7.4 5.4 9.9a5.4 5.4 0 1 1-10.8 0C6.6 10.4 8.6 7.4 12 3z" />
        </svg>
      );
    case "wind":
      return (
        <svg {...common}>
          <path d="M3 8h9a2.5 2.5 0 1 0-2.4-3.2" />
          <path d="M3 12h13a2.6 2.6 0 1 1-2.5 3.3" />
          <path d="M3 16h7" />
        </svg>
      );
    case "structure":
      return (
        <svg {...common}>
          <path d="M12 3l7 4v8l-7 4-7-4V7z" />
          <path d="M12 3v18M5 7l7 4 7-4" />
        </svg>
      );
    case "shield-drop":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.2-3 7.4-7 8.4-4-1-7-4.2-7-8.4V6z" />
          <path d="M12 9c1.6 2 2.4 3.2 2.4 4.2a2.4 2.4 0 1 1-4.8 0C9.6 12.2 10.4 11 12 9z" />
        </svg>
      );
    case "shield-check":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.2-3 7.4-7 8.4-4-1-7-4.2-7-8.4V6z" />
          <path d="M9 11.5l2 2 4-4" />
        </svg>
      );
  }
}

function Card({
  card,
  i,
  total,
  progress,
}: {
  card: CardData;
  i: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: local } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });
  const imageScale = useTransform(local, [0, 1], [1.25, 1]);
  const targetScale = 1 - (total - 1 - i) * 0.05;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);

  const dark = card.variant === "outdoor";
  const cobalt = card.variant === "cert";
  const shell = dark
    ? "bg-graphite text-paper"
    : cobalt
    ? "bg-cobalt text-white"
    : "bg-white text-graphite ring-1 ring-line";
  const subtext = dark ? "text-paper/70" : cobalt ? "text-white/85" : "text-mute";

  return (
    <div
      ref={ref}
      id={card.id}
      className="sticky top-[80px] flex h-[calc(100vh-80px)] items-center justify-center px-4 sm:px-6"
    >
      <motion.div
        style={{ scale, top: `${i * 22}px` }}
        className={`relative grid w-full max-w-[1100px] gap-6 overflow-hidden rounded-[2rem] p-8 shadow-[0_40px_90px_-50px_rgba(12,18,32,0.55)] lg:grid-cols-2 lg:gap-10 lg:p-12 ${shell}`}
      >
        {/* copy */}
        <div className="flex flex-col justify-center">
          <p
            className={`mb-3 text-xs font-semibold uppercase tracking-[0.24em] ${
              dark ? "text-cobalt" : cobalt ? "text-white/80" : "text-cobalt"
            }`}
          >
            {card.eyebrow}
          </p>
          <h3 className="font-display text-3xl font-bold leading-[1.03] tracking-tightest lg:text-[2.6rem]">
            {card.title}
          </h3>
          <p className={`mt-3 max-w-md text-base leading-relaxed ${subtext}`}>
            {card.intro}
          </p>

          {/* icon points */}
          {card.points && (
            <ul className="mt-6 grid gap-4">
              {card.points.map((p) => (
                <li key={p.label} className="flex items-start gap-4">
                  <span
                    className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-cobalt ${
                      dark ? "bg-white/[0.06] ring-1 ring-white/15" : "bg-cobalt/[0.07] ring-1 ring-cobalt/20"
                    }`}
                  >
                    <Icon name={p.icon} />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold">{p.label}</p>
                    <p className={`text-sm leading-snug ${subtext}`}>{p.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* masah conditions (cert card) */}
          {card.variant === "cert" && (
            <ul className="mt-6 grid gap-3">
              {CONDITIONS.map((c) => (
                <li key={c.n} className="flex gap-4">
                  <span className="font-display text-lg font-bold text-white/90">
                    {c.n}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold">{c.t}</p>
                    <p className="text-sm text-white/80">{c.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <Link
            href={card.href}
            className={`mt-8 inline-flex w-fit items-center gap-2 text-sm font-semibold ${
              dark || cobalt ? "text-white" : "text-graphite"
            }`}
          >
            {card.cta}
            <span aria-hidden>→</span>
          </Link>

          {card.variant === "cert" && (
            <p className="mt-6 max-w-md text-xs leading-relaxed text-white/75">
              <span className="font-semibold text-white">
                Scholarly certification is on the way.
              </span>{" "}
              Until it is issued we make no formal claim — please consult your own
              scholar; schools of thought vary.
            </p>
          )}
        </div>

        {/* visual */}
        {card.image ? (
          <div className="relative min-h-[18rem] overflow-hidden rounded-[1.5rem] bg-stage">
            <motion.div style={{ scale: imageScale }} className="absolute inset-0">
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        ) : (
          <div className="relative flex min-h-[18rem] items-center justify-center overflow-hidden rounded-[1.5rem] bg-white/10">
            <span className="font-display text-[7rem] font-extrabold leading-none text-white/15">
              masah
            </span>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function StackingReasons() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section className="bg-paper py-20 lg:py-28">
      <Container className="mb-6">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
            One sock, two reasons
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
            Which brings you here?
          </h2>
          <p className="mt-4 max-w-lg text-lg text-mute">
            The same engineering serves two very different jobs — and answers the
            wudu question honestly. Keep scrolling.
          </p>
        </Reveal>
      </Container>

      <div ref={container}>
        {CARDS.map((c, i) => (
          <Card
            key={c.id}
            card={c}
            i={i}
            total={CARDS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
