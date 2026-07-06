"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "../components/ui";
import { Reveal } from "../components/Reveal";

type Product = {
  name: string;
  price: number;
  was?: number;
  img: string;
  swatches: string[];
  cat: "outdoor" | "wudu" | "bundle";
  rating: number;
  reviews: number;
  badge?: "Sale" | "New" | "Sold out";
};

const PRODUCTS: Product[] = [
  { name: "HydroSox Original — Black", price: 20, img: "/product/collection/black.jpg", swatches: ["#141414", "#1c2740", "#3a3d42", "#e9e7e1"], cat: "outdoor", rating: 4.9, reviews: 0 },
  { name: "HydroSox Original — Navy", price: 20, img: "/product/collection/navy.jpg", swatches: ["#1c2740", "#141414", "#3a3d42"], cat: "outdoor", rating: 4.8, reviews: 0 },
  { name: "HydroSox Original — Grey", price: 20, img: "/product/collection/grey.jpg", swatches: ["#3a3d42", "#141414", "#e9e7e1"], cat: "outdoor", rating: 4.8, reviews: 0 },
  { name: "HydroSox Original — White", price: 20, img: "/product/collection/white.jpg", swatches: ["#e9e7e1", "#141414"], cat: "wudu", rating: 4.7, reviews: 0 },
  { name: "HydroSox Trail — Olive", price: 24, was: 27, img: "/product/collection/ember.jpg", swatches: ["#6b7a2e", "#141414"], cat: "outdoor", rating: 4.9, reviews: 0, badge: "Sale" },
  { name: "HydroSox Trail — Rust", price: 24, was: 27, img: "/product/collection/forest.jpg", swatches: ["#9a5a2b", "#141414"], cat: "outdoor", rating: 4.8, reviews: 0, badge: "Sale" },
  { name: "HydroSox Wudu Pro — Violet", price: 22, img: "/product/collection/violet.jpg", swatches: ["#6a3aa8", "#141414"], cat: "wudu", rating: 4.9, reviews: 0, badge: "New" },
  { name: "HydroSox Cooling — Rose", price: 24, img: "/product/collection/teal.jpg", swatches: ["#a83a6b", "#141414"], cat: "wudu", rating: 4.7, reviews: 0, badge: "New" },
  { name: "2-Pair Bundle — Mixed", price: 34.99, was: 40, img: "/product/hydrosox-3-3.jpg", swatches: ["#141414", "#1c2740", "#3a3d42", "#e9e7e1"], cat: "bundle", rating: 4.9, reviews: 0, badge: "Sale" },
];

const FILTERS = [
  { k: "all", label: "All" },
  { k: "outdoor", label: "Outdoor" },
  { k: "wudu", label: "Wudu" },
  { k: "bundle", label: "Bundles" },
] as const;

const SORTS = [
  { k: "featured", label: "Featured" },
  { k: "low", label: "Price: low to high" },
  { k: "high", label: "Price: high to low" },
] as const;

function Stars({ n }: { n: number }) {
  return (
    <span className="flex items-center gap-1 text-xs text-mute">
      <span className="tracking-tight text-cobalt">
        {"★".repeat(Math.round(n))}
        <span className="text-line">{"★".repeat(5 - Math.round(n))}</span>
      </span>
      {n.toFixed(1)}
    </span>
  );
}

export default function ShopCollection() {
  const [filter, setFilter] = useState<string>("all");
  const [sort, setSort] = useState<string>("featured");

  const items = useMemo(() => {
    let list = PRODUCTS.filter((p) => filter === "all" || p.cat === filter);
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [filter, sort]);

  return (
    <section className="bg-paper pb-24">
      <Container>
        {/* breadcrumb + title */}
        <Reveal className="border-b border-line pb-6">
          <p className="mb-4 text-xs text-mute">
            <Link href="/" className="hover:text-graphite">
              Home
            </Link>{" "}
            / <span className="text-graphite">Shop</span>
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tightest text-graphite lg:text-5xl">
            All waterproof socks
          </h2>
          <p className="mt-3 max-w-xl text-mute">
            One membrane, every colour and use-case. Waterproof, breathable, and
            valid for wudu.
          </p>
        </Reveal>

        {/* filter + sort bar */}
        <div className="sticky top-16 z-20 -mx-6 mt-6 flex flex-wrap items-center justify-between gap-4 bg-paper/90 px-6 py-4 backdrop-blur">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.k}
                onClick={() => setFilter(f.k)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  filter === f.k
                    ? "bg-graphite text-paper"
                    : "border border-line text-graphite hover:border-graphite/40"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-mute">{items.length} products</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-graphite outline-none focus:border-cobalt"
            >
              {SORTS.map((s) => (
                <option key={s.k} value={s.k}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* grid */}
        <div className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 0.06}>
              <div className="group">
                <Link href="#featured" className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-white ring-1 ring-line">
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 90vw, 30vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  {p.badge && (
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        p.badge === "Sale"
                          ? "bg-cobalt text-white"
                          : p.badge === "New"
                          ? "bg-graphite text-white"
                          : "bg-mute text-white"
                      }`}
                    >
                      {p.badge}
                    </span>
                  )}
                </Link>

                <div className="mt-3 flex items-center gap-1.5">
                  {p.swatches.map((s) => (
                    <span
                      key={s}
                      className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
                      style={{ backgroundColor: s }}
                    />
                  ))}
                </div>

                <h3 className="mt-2 font-display text-base font-semibold text-graphite">
                  {p.name}
                </h3>
                <div className="mt-1 flex items-center gap-2">
                  <span className="font-semibold text-graphite">
                    £{p.price.toFixed(2)}
                  </span>
                  {p.was && (
                    <span className="text-sm text-mute line-through">
                      £{p.was.toFixed(2)}
                    </span>
                  )}
                </div>
                <div className="mt-1.5">
                  <Stars n={p.rating} />
                </div>

                <Link
                  href="#featured"
                  className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-graphite/20 py-2.5 text-sm font-semibold text-graphite transition hover:border-graphite hover:bg-graphite hover:text-paper"
                >
                  Choose options
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
