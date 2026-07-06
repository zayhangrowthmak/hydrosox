import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

// Honesty guardrail: HydroSox is a 2026 brand — no fabricated review counts or
// quotes. This renders the module STRUCTURE with an honest launch state.
export default function Reviews() {
  return (
    <section className="bg-paper pb-24">
      <Container>
        <div className="rounded-3xl border border-dashed border-line p-8 text-center lg:p-14">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
              Verified reviews
            </p>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tightest text-graphite lg:text-4xl">
              We&apos;d rather show you real proof than borrowed stars.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-mute">
              Verified, photo-backed reviews — including customer water-test
              clips — populate here as the first pairs ship. No seeded ratings,
              no inflated counts.
            </p>
          </Reveal>
          <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
            {["Water-test clip", "Trail review", "Wudu review"].map((t) => (
              <div
                key={t}
                className="flex h-28 flex-col items-center justify-center gap-2 rounded-2xl bg-white text-sm text-mute ring-1 ring-line"
              >
                <span className="text-cobalt">◇</span>
                {t}
                <span className="text-[11px] uppercase tracking-widest text-mute/60">
                  populates at launch
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
