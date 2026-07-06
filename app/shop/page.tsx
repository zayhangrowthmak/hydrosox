import type { Metadata } from "next";
import { PageHero, CtaBand } from "../components/page-parts";
import ProductQuickAdd from "../sections/ProductQuickAdd";
import ShopCollection from "../sections/ShopCollection";
import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

export const metadata: Metadata = {
  title: "Shop — HydroSox Waterproof Socks",
  description:
    "Shop the HydroSox waterproof sock collection — Porelle® membrane, 3-layer build, in every colourway. From £20 a pair. Free UK & GCC shipping.",
};

export default function ShopPage() {
  return (
    <main>
      <PageHero
        eyebrow="Shop"
        title={
          <>
            One membrane.
            <br />
            <span className="text-cobalt">Every colour.</span>
          </>
        }
        sub="Waterproof enough for a river crossing, breathable enough for the heat, and valid for wudu. Browse the collection below."
        image="/product/hydrosox-5-1.jpg"
        imageAlt="HydroSox waterproof socks in four colourways"
        cta="Shop the collection"
        ctaHref="#collection"
        secondary={{ label: "See the technology", href: "/technology" }}
      />

      <div id="collection" className="scroll-mt-20">
        <ShopCollection />
      </div>

      {/* Featured product — the buy box the collection cards point to */}
      <div id="featured" className="scroll-mt-20 bg-paper">
        <Container>
          <Reveal className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              Featured — the Original
            </p>
          </Reveal>
        </Container>
        <ProductQuickAdd />
      </div>

      <CtaBand
        title="Dry feet are two clicks away."
        sub="From £20 a pair, or 2 for £34.99. Free UK & GCC shipping, secure checkout, or order via WhatsApp."
        cta="Add to cart — from £20"
      />
    </main>
  );
}
