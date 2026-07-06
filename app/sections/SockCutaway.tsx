"use client";

import { useEffect, useRef, useState } from "react";
import NextImage from "next/image";
import { motion, AnimatePresence, useScroll, useReducedMotion } from "framer-motion";

const FRAME_COUNT = 95;
const framePath = (i: number) =>
  `/frames/frame-${String(i).padStart(3, "0")}.png`;

// The explode plays over the first EXPLODE_END of the pinned scroll; the rest
// holds the last frame while the interactive layer overlay is live.
const EXPLODE_END = 0.7;

type Layer = {
  file: string;
  n: string;
  name: string;
  detail: string;
  tags: string[];
  cx: number;
  cy: number;
};

const LAYERS: Layer[] = [
  {
    file: "/product/layers2/knit.png",
    n: "01",
    name: "Outer knit",
    detail:
      "The durable outer face — abrasion-resistant with a water-shedding finish. It takes the daily beating so the membrane never has to.",
    tags: ["Abrasion-tough", "Water-shedding"],
    cx: 22.3,
    cy: 49,
  },
  {
    file: "/product/layers2/membrane.png",
    n: "02",
    name: "Porelle® membrane",
    detail:
      "The waterproof heart. A microporous membrane that blocks liquid water yet lets sweat vapour out — 100% waterproof, still breathable. PFOA-free.",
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

export default function SockCutaway() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetFrame = useRef(0);
  const currentFrame = useRef(0);
  const interactiveRef = useRef(false);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [active, setActive] = useState(1);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
    layoutEffect: false,
  });

  // Preload frames
  useEffect(() => {
    let count = 0;
    const imgs: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = framePath(i);
      img.onload = img.onerror = () => {
        count++;
        setLoaded(count);
        if (count === FRAME_COUNT) setReady(true);
      };
      imgs[i] = img;
    }
    imagesRef.current = imgs;
  }, []);

  const draw = (frame: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[frame];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
      canvas.width = cw * dpr;
      canvas.height = ch * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    // Match the interactive hover diagram's box (w-[min(90vw,1040px)]) so the
    // sock is the SAME size in the scrub phase and the hover phase — no jump.
    const targetW = Math.min(cw * 0.9, 1040);
    const scale = targetW / iw;
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  };

  // Map scroll → frame + toggle interactive at the end
  useEffect(() => {
    const unsub = scrollYProgress.on("change", (p) => {
      const fp = Math.min(1, p / EXPLODE_END);
      targetFrame.current = Math.round(fp * (FRAME_COUNT - 1));
      const shouldInteract = p >= EXPLODE_END - 0.01;
      if (shouldInteract !== interactiveRef.current) {
        interactiveRef.current = shouldInteract;
        setInteractive(shouldInteract);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    const loop = () => {
      const cur = currentFrame.current;
      const tgt = targetFrame.current;
      const next = cur + (tgt - cur) * 0.22;
      currentFrame.current = Math.abs(tgt - next) < 0.5 ? tgt : next;
      draw(Math.round(currentFrame.current));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onResize = () => draw(Math.round(currentFrame.current));
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [ready]);

  useEffect(() => {
    if (reduce && ready) draw(FRAME_COUNT - 1);
  }, [reduce, ready]);

  // hover → nearest layer to cursor x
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

  const pct = Math.round((loaded / FRAME_COUNT) * 100);
  const layer = LAYERS[active];

  return (
    <section
      ref={sectionRef}
      className="relative bg-stage"
      style={{ height: reduce ? "auto" : "400vh" }}
      aria-label="The HydroSox waterproof sock separating into its three layers, then an interactive layer explorer"
    >
      <div
        className={
          reduce
            ? "relative flex min-h-[80vh] items-center"
            : "sticky top-0 flex h-screen items-center overflow-hidden"
        }
      >
        {/* letterbox */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-16 bg-gradient-to-b from-stage to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-16 bg-gradient-to-t from-stage to-transparent" />

        {/* heading */}
        <div className="pointer-events-none absolute left-6 top-20 z-30 sm:left-12 lg:left-20">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
            The build
          </p>
          <h2 className="max-w-xs font-display text-3xl font-bold leading-[1.02] tracking-tightest text-graphite sm:text-4xl">
            {interactive ? "Hover a layer. It lifts." : "Three layers, taken apart."}
          </h2>
          <p className="mt-2 max-w-[15rem] text-sm text-mute">
            {interactive
              ? "Sweep across each layer to see the material."
              : "Scroll to pull the sock apart."}
          </p>
        </div>

        {/* the scrub canvas */}
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            interactive ? "opacity-0" : "opacity-100"
          }`}
          aria-hidden="true"
        />

        {/* interactive layer overlay — floats on desktop, stacks on mobile */}
        <div
          className={`absolute inset-0 z-20 transition-opacity duration-500 ${
            interactive ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="flex h-full flex-col items-center justify-center gap-5 px-4 pt-24 pb-6 lg:block lg:p-0">
          <div
            onMouseMove={interactive ? onMove : undefined}
            className="relative aspect-[666/375] w-full max-w-[440px] select-none lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[min(90vw,1040px)] lg:max-w-none lg:-translate-x-1/2 lg:-translate-y-1/2"
          >
            {LAYERS.map((l, i) => {
              const on = i === active;
              return (
                <motion.div
                  key={l.file}
                  className="absolute inset-0"
                  animate={{
                    y: interactive && on ? -16 : 0,
                    scale: interactive && on ? 1.05 : 1,
                    opacity: interactive && !on ? 0.5 : 1,
                    filter:
                      interactive && on
                        ? "drop-shadow(0 24px 28px rgba(12,18,32,0.3))"
                        : "drop-shadow(0 0 0 rgba(0,0,0,0))",
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ zIndex: on ? 20 : 10 }}
                >
                  <NextImage
                    src={l.file}
                    alt={l.name}
                    fill
                    sizes="90vw"
                    className="pointer-events-none object-contain"
                    priority={i === 3}
                  />
                </motion.div>
              );
            })}

            {/* markers */}
            {interactive &&
              LAYERS.map((l, i) => (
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

          {/* details box — in-flow on mobile, floating right on desktop */}
          <div className="w-full max-w-sm lg:absolute lg:right-6 lg:top-1/2 lg:w-80 lg:-translate-y-1/2 xl:right-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-white p-7 shadow-[0_30px_60px_-30px_rgba(12,18,32,0.4)] ring-1 ring-line"
              >
                <p className="font-display text-sm font-bold text-cobalt">
                  Layer {layer.n}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tightest text-graphite">
                  {layer.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">
                  {layer.detail}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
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
          </div>

          {/* touch switcher — mobile only */}
          <div className="flex gap-2 lg:hidden">
            {LAYERS.map((l, i) => (
              <button
                key={l.n}
                onClick={() => setActive(i)}
                className={`h-9 w-9 rounded-full text-xs font-bold transition ${
                  i === active
                    ? "bg-cobalt text-white"
                    : "border border-line bg-white/80 text-graphite"
                }`}
              >
                {l.n}
              </button>
            ))}
          </div>
          </div>
        </div>

        {/* Loader */}
        {!ready && !reduce && (
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-stage">
            <div className="h-px w-40 overflow-hidden bg-line">
              <div
                className="h-full bg-cobalt transition-[width] duration-200"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-4 font-body text-xs uppercase tracking-[0.28em] text-mute">
              Preparing the cutaway · {pct}%
            </p>
          </div>
        )}

        {/* progress hairline */}
        {!reduce && (
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="absolute bottom-0 left-0 z-40 h-[2px] w-full origin-left bg-cobalt/70"
          />
        )}
      </div>
    </section>
  );
}
