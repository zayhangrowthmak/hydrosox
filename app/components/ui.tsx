import Link from "next/link";
import Image from "next/image";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="HydroSox home" className="inline-flex items-center">
      <Image
        src="/brand/logo-blue-light-2.png"
        alt="HydroSox"
        width={1000}
        height={271}
        priority
        className={`h-7 w-auto ${light ? "brightness-0 invert-0" : ""}`}
      />
    </Link>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[78rem] px-6 sm:px-10 ${className}`}>
      {children}
    </div>
  );
}

export function CtaButton({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost" | "ghostLight";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 will-change-transform hover:-translate-y-[1px]";
  const styles = {
    solid: "bg-cobalt text-white hover:bg-cobaltDeep shadow-[0_10px_30px_-12px_rgba(42,75,212,0.6)]",
    ghost: "border border-graphite/20 text-graphite hover:border-graphite/50",
    ghostLight: "border border-paper/30 text-paper hover:border-paper/70",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
