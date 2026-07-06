"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container, CtaButton } from "../components/ui";

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

const TICKER = [
  "100% Waterproof",
  "Porelle® membrane",
  "Breathable",
  "PFOA-free",
  "Valid for wudu",
  "Ships UK & GCC",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      {/* Depth: ghost monogram + single soft brand glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-28 select-none font-display text-[22rem] font-extrabold leading-none tracking-tightest text-graphite/[0.035] lg:text-[28rem]"
      >
        HS
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute right-[6%] top-[10%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(0,147,255,0.10),transparent)]"
      />

      <Container className="relative grid items-center gap-10 pt-16 pb-10 lg:grid-cols-[1fr_1fr] lg:pt-20">
        {/* Copy */}
        <div className="relative z-10">
          <motion.p
            custom={0}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-mute"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
            The waterproof sock, re-engineered
          </motion.p>

          <h1 className="font-display text-[3.6rem] font-extrabold leading-[0.9] tracking-tightest text-graphite sm:text-[5rem] lg:text-[6rem]">
            <motion.span custom={1} variants={rise} initial="hidden" animate="show" className="block">
              Dry feet.
            </motion.span>
            <motion.span custom={2} variants={rise} initial="hidden" animate="show" className="block text-cobalt">
              Anywhere.
            </motion.span>
          </h1>

          <motion.p
            custom={3}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-7 max-w-md text-lg leading-relaxed text-mute"
          >
            One sock, engineered without compromise — waterproof enough for a
            river crossing, breathable enough for the heat. Made for the trail,
            valid for wudu.
          </motion.p>

          <motion.div
            custom={4}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <CtaButton href="#shop">Shop the sock — from £20</CtaButton>
            <CtaButton href="#cutaway" variant="ghost">
              See what&apos;s inside
            </CtaButton>
          </motion.div>

          <motion.dl
            custom={5}
            variants={rise}
            initial="hidden"
            animate="show"
            className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6"
          >
            {[
              { k: "3-layer", v: "Porelle® build" },
              { k: "100%", v: "Waterproof" },
              { k: "UK · GCC", v: "£ / AED" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-xl font-bold tracking-tightest text-graphite">
                  {s.k}
                </dt>
                <dd className="mt-0.5 text-xs leading-snug text-mute">{s.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Real proof photography — socks in a stream, still dry */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[5/6] w-full overflow-hidden rounded-[2rem] ring-1 ring-black/5 shadow-[0_40px_80px_-40px_rgba(12,18,32,0.45)]">
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src="/product/hydro-socks-5.jpg"
                alt="HydroSox waterproof socks resting in a running stream, still dry"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

            {/* proof caption */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <p className="max-w-[10rem] text-sm font-medium leading-snug text-white/95">
                Real socks. A real stream. Still bone-dry.
              </p>
              <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-graphite">
                100% Waterproof
              </span>
            </div>
          </div>

          {/* floating spec chip */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="absolute -right-3 top-8 rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_18px_40px_-24px_rgba(12,18,32,0.5)]"
          >
            <p className="text-xs font-semibold text-graphite">Porelle® membrane</p>
            <p className="text-[11px] text-mute">40 yrs of waterproof heritage</p>
          </motion.div>
        </motion.div>
      </Container>

      {/* Value-prop ticker */}
      <div className="relative mt-2 overflow-hidden border-y border-line bg-white/40 py-3">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-10 text-sm font-medium uppercase tracking-[0.14em] text-graphite/70"
            >
              {t}
              <span className="text-cobalt">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="flex justify-center py-6">
        <div className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.28em] text-mute">
          Scroll to see inside
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block h-8 w-px bg-gradient-to-b from-cobalt to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
