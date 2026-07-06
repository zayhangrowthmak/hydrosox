"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "../components/ui";

function Path({
  id,
  eyebrow,
  title,
  body,
  cta,
  tone,
}: {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  tone: "outdoor" | "wudu";
}) {
  const outdoor = tone === "outdoor";
  return (
    <Link href={`#${id}`} id={id} className="group relative block">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`relative flex h-full min-h-[26rem] flex-col justify-between overflow-hidden rounded-3xl p-8 lg:p-10 ${
          outdoor ? "bg-graphite text-paper" : "bg-white text-graphite ring-1 ring-line"
        }`}
      >
        <div className="relative z-10">
          <p
            className={`mb-4 text-xs font-semibold uppercase tracking-[0.28em] ${
              outdoor ? "text-cobalt" : "text-cobalt"
            }`}
          >
            {eyebrow}
          </p>
          <h3 className="font-display text-3xl font-bold leading-[1.02] tracking-tightest lg:text-4xl">
            {title}
          </h3>
          <p
            className={`mt-4 max-w-sm text-base leading-relaxed ${
              outdoor ? "text-paper/70" : "text-mute"
            }`}
          >
            {body}
          </p>
        </div>
        <span
          className={`relative z-10 mt-8 inline-flex items-center gap-2 text-sm font-semibold ${
            outdoor ? "text-paper" : "text-graphite"
          }`}
        >
          {cta}
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>

        {/* sock silhouette accent */}
        <div className="pointer-events-none absolute -right-10 -bottom-10 h-64 w-64 opacity-[0.14] transition-transform duration-500 group-hover:scale-105">
          <Image
            src="/exploded/frame-000.jpg"
            alt=""
            fill
            sizes="16rem"
            className="object-contain"
            aria-hidden
          />
        </div>
      </motion.div>
    </Link>
  );
}

export default function AudienceRouter() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <Container>
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
            One sock, two reasons
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
            Which brings you here?
          </h2>
          <p className="mt-4 max-w-lg text-lg text-mute">
            The same engineering serves two very different jobs. Pick your path —
            we&apos;ll speak your language from here.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <Path
            id="outdoor"
            tone="outdoor"
            eyebrow="For the outdoors"
            title="Wet ground, dry feet."
            body="Hiking, cycling, commuting, fishing — lightweight waterproofing that breathes, so you stop choosing between dry and comfortable."
            cta="Explore the outdoor case"
          />
          <Path
            id="wudu"
            tone="wudu"
            eyebrow="For wudu"
            title="Wipe, and pray."
            body="A waterproof, standing sock engineered to meet the conditions for masah — so ablution fits your day, wherever you are."
            cta="See the masah case"
          />
        </div>
      </Container>
    </section>
  );
}
