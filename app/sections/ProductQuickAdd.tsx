"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

const COLORS = [
  { name: "Black", hex: "#141414" },
  { name: "Black Blue", hex: "#1c2740" },
  { name: "Black Grey", hex: "#3a3d42" },
  { name: "White", hex: "#e9e7e1" },
];
const SIZES = ["S", "M", "L", "XL"];
// Illustrative UK/EU shoe-size mapping — confirm exact ranges with the client.
const SIZE_GUIDE = [
  { s: "S — Small", uk: "3–5", eu: "36–38" },
  { s: "M — Medium", uk: "6–8", eu: "39–42" },
  { s: "L — Large", uk: "9–11", eu: "43–45" },
  { s: "XL — Extra Large", uk: "12–13", eu: "46–48" },
];

export default function ProductQuickAdd() {
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(1);
  const [bundle, setBundle] = useState(true);
  const [showGuide, setShowGuide] = useState(false);

  return (
    <section id="shop" className="scroll-mt-24 bg-paper pb-24">
      <Container>
        <div className="grid gap-10 rounded-3xl bg-white p-6 ring-1 ring-line lg:grid-cols-2 lg:gap-14 lg:p-10">
          {/* Media */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-paper">
            <Image
              src="/product/hydrosox-5-1.jpg"
              alt="HydroSox waterproof socks in four colourways"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-graphite px-3 py-1 text-xs font-semibold text-paper">
              Flagship
            </span>
          </div>

          {/* Buy box */}
          <div className="flex flex-col justify-center">
            <Reveal>
              <h2 className="font-display text-3xl font-bold tracking-tightest text-graphite lg:text-4xl">
                HydroSox Waterproof Sock
              </h2>
              <p className="mt-3 max-w-md text-mute">
                The one product we make — waterproof, breathable, and built to
                stand on its own.
              </p>
            </Reveal>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-graphite">
                {bundle ? "£34.99" : "£20.00"}
              </span>
              {bundle && (
                <>
                  <span className="text-mute line-through">£40.00</span>
                  <span className="rounded-full bg-cobalt/10 px-2.5 py-1 text-xs font-semibold text-cobaltDeep">
                    Save £5.01
                  </span>
                </>
              )}
            </div>

            {/* Colour */}
            <div className="mt-7">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-mute">
                Colour — {COLORS[color].name}
              </p>
              <div className="flex gap-2.5">
                {COLORS.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(i)}
                    aria-label={c.name}
                    className={`h-9 w-9 rounded-full ring-offset-2 transition ${
                      color === i ? "ring-2 ring-cobalt" : "ring-1 ring-line"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-mute">
                  Size
                </p>
                <button
                  type="button"
                  onClick={() => setShowGuide((g) => !g)}
                  className="flex items-center gap-1 text-xs font-semibold text-cobalt hover:text-cobaltDeep"
                  aria-expanded={showGuide}
                >
                  Size guide
                  <span
                    className={`transition-transform duration-300 ${
                      showGuide ? "rotate-180" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>
              </div>
              <div className="flex gap-2.5">
                {SIZES.map((s, i) => (
                  <button
                    key={s}
                    onClick={() => setSize(i)}
                    className={`h-11 flex-1 rounded-xl text-sm font-semibold transition ${
                      size === i
                        ? "bg-graphite text-paper"
                        : "border border-line text-graphite hover:border-graphite/40"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Size guide chart */}
              <div
                className={`grid overflow-hidden transition-all duration-300 ${
                  showGuide ? "mt-3 max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-line">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-paper text-[11px] uppercase tracking-wide text-mute">
                        <th className="px-4 py-2.5 font-semibold">Size</th>
                        <th className="px-4 py-2.5 font-semibold">UK shoe</th>
                        <th className="px-4 py-2.5 font-semibold">EU</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {SIZE_GUIDE.map((r, i) => (
                        <tr
                          key={r.s}
                          className={size === i ? "bg-cobalt/[0.06]" : "bg-white"}
                        >
                          <td className="px-4 py-2.5 font-semibold text-graphite">
                            {r.s}
                          </td>
                          <td className="px-4 py-2.5 text-mute">{r.uk}</td>
                          <td className="px-4 py-2.5 text-mute">{r.eu}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="border-t border-line bg-white px-4 py-2.5 text-xs text-mute">
                    Pick your usual shoe size. Between sizes? Size up for comfort.
                  </p>
                </div>
              </div>
            </div>

            {/* Bundle toggle */}
            <button
              onClick={() => setBundle((b) => !b)}
              className={`mt-6 flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                bundle ? "border-cobalt bg-cobalt/[0.04]" : "border-line"
              }`}
            >
              <span>
                <span className="block text-sm font-semibold text-graphite">
                  2-pair bundle — most popular
                </span>
                <span className="block text-xs text-mute">
                  A spare pair for every trip. Save £5.01.
                </span>
              </span>
              <span
                className={`ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                  bundle ? "border-cobalt bg-cobalt text-white" : "border-line"
                }`}
              >
                {bundle ? "✓" : ""}
              </span>
            </button>

            <button className="mt-6 w-full rounded-full bg-cobalt py-4 text-sm font-semibold text-white shadow-[0_14px_40px_-14px_rgba(42,75,212,0.7)] transition hover:-translate-y-[1px] hover:bg-cobaltDeep">
              Add to cart · {bundle ? "£34.99" : "£20.00"}
            </button>
            <p className="mt-3 text-center text-xs text-mute">
              Secure checkout · Free UK &amp; GCC shipping · Or order via WhatsApp
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
