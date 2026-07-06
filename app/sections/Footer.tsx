import Link from "next/link";
import { Container, Wordmark } from "../components/ui";

const COLS = [
  {
    h: "Shop",
    links: ["Waterproof Sock", "2-Pair Bundle", "Outdoor", "Wudu"],
  },
  {
    h: "Learn",
    links: ["Technology", "Wudu & Masah", "Size & Care", "Reviews", "Journal"],
  },
  {
    h: "Company",
    links: ["About", "Our Impact", "Partner With Us", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-10 text-paper">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Wordmark light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/55">
              Genuinely waterproof, breathable socks — engineered for the trail
              and valid for wudu. UK &amp; the Gulf.
            </p>
            <div className="mt-6 flex gap-2 text-xs">
              <span className="rounded-full border border-paper/20 px-3 py-1.5 text-paper/70">
                🇬🇧 UK · £
              </span>
              <span className="rounded-full border border-paper/20 px-3 py-1.5 text-paper/70">
                🇦🇪 GCC · AED
              </span>
              <span className="rounded-full border border-paper/20 px-3 py-1.5 text-paper/70">
                EN · العربية
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLS.map((c) => (
              <div key={c.h}>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper/50">
                  {c.h}
                </h4>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <Link
                        href="#"
                        className="waterline text-sm text-paper/80 hover:text-paper"
                      >
                        {l}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper/50">
                Support &amp; Legal
              </h4>
              <ul className="space-y-2.5 text-sm text-paper/80">
                <li>
                  <a href="mailto:info@hydrosox.com" className="waterline hover:text-paper">
                    info@hydrosox.com
                  </a>
                </li>
                <li>
                  <a href="tel:02034322920" className="waterline hover:text-paper">
                    0203 4322 920
                  </a>
                </li>
                <li>WhatsApp</li>
                <li>Shipping &amp; Returns</li>
                <li>Privacy · Terms</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-paper/10 pt-6 text-xs text-paper/45 sm:flex-row">
          <p>© 2026 HydroSox Ltd — 399–405 Oxford Street, Mayfair, London.</p>
          <p>Porelle® is a registered trademark of PIL Membranes.</p>
        </div>
      </Container>
    </footer>
  );
}
