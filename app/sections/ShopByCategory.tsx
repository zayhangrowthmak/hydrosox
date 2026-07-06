import Image from "next/image";
import Link from "next/link";
import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

const CATS = [
  { t: "Waterproof Sock", d: "The flagship — Porelle® membrane.", href: "/shop", img: "/product/hydrosox-5-1.jpg" },
  { t: "2-Pair Bundle", d: "Buy 2, save £5.01.", href: "/shop", img: "/product/hydrosox-3-3.jpg" },
  { t: "For Outdoors", d: "Hiking, cycling, trails.", href: "/outdoor", img: "/product/hydro-socks-2-1.jpg" },
  { t: "For Wudu", d: "Masah-ready, honestly.", href: "/wudu", img: "/product/hydrosox-6-1.jpg" },
  { t: "The Technology", d: "Porelle® + 3-layer build.", href: "/technology", img: "/product/hydro-socks-5.jpg" },
  { t: "About HydroSox", d: "People over profit.", href: "/about", img: "/product/hydro-socks-2-1.jpg" },
];

export default function ShopByCategory() {
  return (
    <section className="bg-paper py-20 lg:py-24">
      <Container>
        <Reveal className="mb-10 max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cobalt">
            Explore
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
            Shop by category.
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATS.map((c, i) => (
            <Reveal key={c.t} delay={i * 0.06}>
              <Link
                href={c.href}
                className="group relative block aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-line"
              >
                <Image
                  src={c.img}
                  alt={c.t}
                  fill
                  sizes="(max-width: 640px) 90vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {c.t}
                    </h3>
                    <p className="mt-0.5 text-sm text-white/75">{c.d}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-graphite transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
