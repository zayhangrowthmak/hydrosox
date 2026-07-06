"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark, Container } from "../components/ui";

const NAV = [
  { label: "Shop", href: "/shop" },
  { label: "Outdoor", href: "/outdoor" },
  { label: "Wudu", href: "/wudu" },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [region, setRegion] = useState<"UK" | "GCC">("UK");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the mobile menu on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line/70 bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent bg-paper"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Wordmark />

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.label}
                href={n.href}
                className={`waterline text-sm font-medium transition-colors ${
                  active ? "text-cobalt" : "text-graphite/80 hover:text-graphite"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setRegion((r) => (r === "UK" ? "GCC" : "UK"))}
            className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-graphite/70 transition-colors hover:border-graphite/40 sm:flex"
            aria-label="Switch region and currency"
          >
            {region === "UK" ? "🇬🇧 UK · £" : "🇦🇪 GCC · AED"}
          </button>
          <Link
            href="/shop"
            className="hidden rounded-full bg-graphite px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-cobalt sm:inline-block"
          >
            Shop
          </Link>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <div className="relative h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full bg-graphite transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full bg-graphite transition-opacity duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-full bg-graphite transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </Container>

      {/* mobile menu */}
      <div
        className={`overflow-hidden border-t border-line/60 bg-paper transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={n.href}
              className="rounded-xl px-3 py-3 text-base font-medium text-graphite hover:bg-white"
            >
              {n.label}
            </Link>
          ))}
          <div className="mt-2 flex items-center gap-2">
            <Link
              href="/shop"
              className="flex-1 rounded-full bg-graphite px-5 py-3 text-center text-sm font-semibold text-paper"
            >
              Shop the sock
            </Link>
            <button
              onClick={() => setRegion((r) => (r === "UK" ? "GCC" : "UK"))}
              className="rounded-full border border-line px-4 py-3 text-xs font-semibold text-graphite/70"
            >
              {region === "UK" ? "🇬🇧 £" : "🇦🇪 AED"}
            </button>
          </div>
        </Container>
      </div>
    </header>
  );
}
