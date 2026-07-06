"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "../components/ui";

type Layer = {
  file: string;
  n: string;
  name: string;
  detail: string;
  tags: string[];
  cx: number; // centre X (%) within the diagram — from the isolated cutout
  cy: number; // centre Y (%)
};

// cx/cy come straight from the connected-component centroids of the last frame,
// so the markers and pop line up exactly with each real layer.
const LAYERS: Layer[] = [
  {
    file: "/product/layers2/knit.png",
    n: "01",
    name: "Outer knit",
    detail:
      "The durable outer face. Abrasion-resistant with a water-shedding finish — it takes the daily beating so the membrane underneath never has to.",
    tags: ["Abrasion-tough", "Water-shedding"],
    cx: 22.3,
    cy: 49,
  },
  {
    file: "/product/layers2/membrane.png",
    n: "02",
    name: "Porelle® membrane",
    detail:
      "The waterproof heart. A microporous membrane that blocks liquid water completely yet lets sweat vapour out — 100% waterproof, still breathable. PFOA-free.",
    tags: ["100% waterproof", "Breathable", "PFOA-free"],
    cx: 34.6,
    cy: 50,
  },
  {
    file: "/product/layers2/mesh.png",
    n: "03",
    name: "Mesh liner",
    detail:
      "The soft layer against the skin. It wicks moisture off the foot so you stay dry from the inside too — comfortable in Gulf heat and on the trail.",
    tags: ["Moisture-wicking", "Soft-touch"],
    cx: 44.2,
    cy: 52,
  },
  {
    file: "/product/layers2/sock.png",
    n: "04",
    name: "The finished sock",
    detail:
      "Three layers sealed into one — no bulk, no compromise. Waterproof enough for a river crossing, breathable enough for the heat. Trail-ready, wudu-valid.",
    tags: ["3-in-1", "Trail-ready", "Wudu-valid"],
    cx: 61.6,
    cy: 52,
  },
];

export default function LayerExplorer() {
  const [active, setActive] = useState(1);

  // pick the nearest layer to the cursor's x within the diagram
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xp = ((e.clientX - rect.left) / rect.width) * 100;
    let best = 0;
    let bestD = Infinity;
    LAYERS.forEach((l, i) => {
      const d = Math.abs(l.cx - xp);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setActive(best);
  };

  const layer = LAYERS[active];

  return (
    <section className="bg-stage pb-24 pt-10">
      <Container>
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
            The last frame — now interactive
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
            Hover a layer. It lifts.
          </h2>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Interactive exploded diagram — real isolated layers */}
          <div
            onMouseMove={onMove}
            className="relative aspect-[666/375] w-full select-none"
          >
            {LAYERS.map((l, i) => {
              const on = i === active;
              return (
                <motion.div
                  key={l.file}
                  className="absolute inset-0"
                  animate={{
                    y: on ? -14 : 0,
                    scale: on ? 1.05 : 1,
                    opacity: on ? 1 : 0.55,
                    filter: on
                      ? "drop-shadow(0 22px 26px rgba(12,18,32,0.28))"
                      : "drop-shadow(0 0 0 rgba(0,0,0,0))",
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ zIndex: on ? 20 : 10 }}
                >
                  <Image
                    src={l.file}
                    alt={l.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="pointer-events-none object-contain"
                    priority={i === 3}
                  />
                </motion.div>
              );
            })}

            {/* numbered markers on each layer */}
            {LAYERS.map((l, i) => (
              <span
                key={l.n}
                className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${l.cx}%`, top: `${l.cy}%` }}
              >
                <span
                  className={`flex items-center justify-center rounded-full text-[10px] font-bold transition-all duration-300 ${
                    i === active
                      ? "h-7 w-7 bg-cobalt text-white shadow-[0_0_0_6px_rgba(0,147,255,0.15)]"
                      : "h-5 w-5 bg-white/90 text-graphite ring-1 ring-line"
                  }`}
                >
                  {l.n}
                </span>
              </span>
            ))}
          </div>

          {/* Details box */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-white p-7 ring-1 ring-line lg:p-8"
              >
                <p className="font-display text-sm font-bold text-cobalt">
                  Layer {layer.n}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tightest text-graphite">
                  {layer.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-mute">
                  {layer.detail}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {layer.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-cobalt/[0.08] px-3 py-1.5 text-xs font-semibold text-cobaltDeep"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {LAYERS.map((l, i) => (
                <button
                  key={l.n}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`rounded-full py-2 text-xs font-semibold transition ${
                    i === active
                      ? "bg-graphite text-paper"
                      : "border border-line text-graphite hover:border-graphite/40"
                  }`}
                >
                  {l.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
