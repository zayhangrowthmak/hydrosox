"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

type Item = {
  t: string;
  tag: string;
  img: string;
  href?: string;
  cta?: string;
  coming?: boolean;
};

const ITEMS: Item[] = [
  { t: "HydroSox Original", tag: "From £20", img: "/product/hydrosox-5-1.jpg", href: "/shop", cta: "Shop now" },
  { t: "2-Pair Bundle", tag: "Save £5.01", img: "/product/hydrosox-3-3.jpg", href: "/shop", cta: "Shop the bundle" },
  { t: "Cooling Edition", tag: "Coming soon", img: "/product/hydro-socks-5.jpg", coming: true },
  { t: "Non-Slip Edition", tag: "Coming soon", img: "/product/hydro-socks-2-1.jpg", coming: true },
  { t: "Women's Fit", tag: "Coming soon", img: "/product/hydrosox-6-1.jpg", coming: true },
];

export default function RangeCarousel() {
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="bg-paper py-20 lg:py-24">
      <Container>
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              The range
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
              One sock today. More on the way.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className="text-sm font-semibold text-cobalt hover:text-cobaltDeep"
            >
              View all →
            </Link>
            <div className="hidden gap-2 sm:flex">
              <button
                onClick={() => scroll(-1)}
                aria-label="Previous"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-graphite transition hover:border-graphite/40"
              >
                ←
              </button>
              <button
                onClick={() => scroll(1)}
                aria-label="Next"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-graphite transition hover:border-graphite/40"
              >
                →
              </button>
            </div>
          </div>
        </Reveal>
      </Container>

      <div
        ref={scroller}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 sm:px-10 lg:px-[max(2.5rem,calc((100vw-78rem)/2+2.5rem))]"
      >
        {ITEMS.map((it) => (
          <div
            key={it.t}
            className="w-[78vw] shrink-0 snap-start sm:w-[20rem]"
          >
            <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-line">
              <Image
                src={it.img}
                alt={it.t}
                fill
                sizes="(max-width: 640px) 78vw, 20rem"
                className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                  it.coming ? "grayscale" : ""
                }`}
              />
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold ${
                  it.coming
                    ? "bg-graphite/85 text-white"
                    : "bg-white/90 text-graphite"
                }`}
              >
                {it.tag}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-graphite">
                {it.t}
              </h3>
              {it.coming ? (
                <span className="rounded-full border border-line px-4 py-2 text-xs font-semibold text-mute">
                  Notify me
                </span>
              ) : (
                <Link
                  href={it.href!}
                  className="rounded-full bg-graphite px-4 py-2 text-xs font-semibold text-paper transition hover:bg-cobalt"
                >
                  {it.cta}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
