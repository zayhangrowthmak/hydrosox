import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, CtaBand, SectionHead, FeatureCards } from "../components/page-parts";
import ProductQuickAdd from "../sections/ProductQuickAdd";
import { Container } from "../components/ui";
import { Reveal, Parallax } from "../components/Reveal";

export const metadata: Metadata = {
  title: "Shop — HydroSox Waterproof Sock",
  description:
    "Buy the HydroSox waterproof sock — Porelle® membrane, 3-layer build, in four colourways. £20 a pair, or 2 for £34.99. Free UK & GCC shipping.",
};

const WHY = [
  { k: "100%", t: "Waterproof", d: "The Porelle® membrane keeps water out — river crossings, downpours, wudu." },
  { k: "3-layer", t: "Still breathable", d: "Sweat vapour escapes, so feet stay dry from the inside too." },
  { k: "£5.01", t: "Saved on 2 pairs", d: "The 2-pair bundle is our most popular — a spare pair, ready to go." },
];

const COLOURS = [
  { src: "/product/hydrosox-3-3.jpg", label: "Four colourways" },
  { src: "/product/hydro-socks-2-1.jpg", label: "Out on the trail" },
  { src: "/product/hydro-socks-5.jpg", label: "Waterproof, proven" },
];

export default function ShopPage() {
  return (
    <main>
      <PageHero
        eyebrow="Shop"
        title={
          <>
            One sock.
            <br />
            <span className="text-cobalt">Every condition.</span>
          </>
        }
        sub="Waterproof enough for a river crossing, breathable enough for the heat, and valid for wudu. Pick your colour and size below."
        image="/product/hydrosox-5-1.jpg"
        imageAlt="HydroSox waterproof socks in four colourways"
        cta="Add to cart"
        ctaHref="#shop"
        secondary={{ label: "See the technology", href: "/technology" }}
      />

      <ProductQuickAdd />

      <section className="bg-paper pb-20">
        <Container>
          <SectionHead
            eyebrow="Why HydroSox"
            title="Considered where it counts."
            sub="One product, engineered without compromise — so it works everywhere you do."
          />
          <FeatureCards items={WHY} />
        </Container>
      </section>

      <section className="bg-paper pb-24">
        <Container>
          <div className="grid gap-5 sm:grid-cols-3">
            {COLOURS.map((c, i) => (
              <Parallax key={c.src} amount={20 + i * 6}>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-line">
                  <Image
                    src={c.src}
                    alt={c.label}
                    fill
                    sizes="(max-width: 640px) 90vw, 30vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-graphite">
                    {c.label}
                  </span>
                </div>
              </Parallax>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Dry feet are two clicks away."
        sub="£20 a pair, or 2 for £34.99. Free UK & GCC shipping, secure checkout, or order via WhatsApp."
        cta="Add to cart — from £20"
      />
    </main>
  );
}
