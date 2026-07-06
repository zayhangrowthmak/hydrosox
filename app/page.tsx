import Hero from "./sections/Hero";
import SockCutaway from "./sections/SockCutaway";
import ProofStrip from "./sections/ProofStrip";
import StackingReasons from "./sections/StackingReasons";
import ProductQuickAdd from "./sections/ProductQuickAdd";
import RangeCarousel from "./sections/RangeCarousel";
import ShopByCategory from "./sections/ShopByCategory";
import Reviews from "./sections/Reviews";
import Impact from "./sections/Impact";
import LeadCapture from "./sections/LeadCapture";
import { Container } from "./components/ui";
import { Reveal } from "./components/Reveal";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* — entering the theatre: ink bracket — */}
      <section className="bg-ink py-16 text-paper">
        <Container className="max-w-3xl text-center">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              The Cutaway
            </p>
            <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-tightest sm:text-4xl">
              Most socks hide what they&apos;re made of. We&apos;ll take ours
              apart for you.
            </h2>
          </Reveal>
        </Container>
      </section>

      {/* signature: scroll-linked 3-layer cross-section + in-place hover explorer */}
      <div id="cutaway" className="scroll-mt-0">
        <SockCutaway />
      </div>

      {/* — leaving the theatre: ink bracket / payoff — */}
      <section className="bg-ink py-16 text-paper">
        <Container className="flex flex-col items-center gap-6 text-center">
          <Reveal className="flex flex-col items-center gap-6">
            <h2 className="max-w-2xl font-display text-3xl font-bold leading-[1.05] tracking-tightest sm:text-4xl">
              Now you&apos;ve seen the part you&apos;ll never see again.
            </h2>
            <p className="max-w-xl text-paper/60">
              Everything below is what that hidden membrane makes possible — on
              the trail and in ablution.
            </p>
          </Reveal>
        </Container>
      </section>

      <ProofStrip />
      <StackingReasons />
      <ProductQuickAdd />
      <RangeCarousel />
      <ShopByCategory />
      <Reviews />
      <Impact />
      <LeadCapture />
    </main>
  );
}
