import Image from "next/image";
import Link from "next/link";

/** Étoile à huit branches — motif décoratif (tuiles, 404). Le logo lui-même est LogoMark. */
export function StarMark({ className = "h-7 w-7", ...props }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden {...props}>
      <path
        d="M16 2l3.2 6.9 7.5-1.6-1.6 7.5L32 16l-6.9 3.2 1.6 7.5-7.5-1.6L16 30l-3.2-6.9-7.5 1.6 1.6-7.5L0 16l6.9-3.2-1.6-7.5 7.5 1.6z"
        fill="currentColor"
      />
      <circle cx="16" cy="16" r="4" fill="var(--color-plaster)" />
    </svg>
  );
}

/** Marque Dir Khir (générée avec ElevenLabs, détourée) — voir public/images/logo-mark.png */
export function LogoMark({ size = 36, className = "" }) {
  return (
    <Image
      src="/images/logo-mark.png"
      alt=""
      width={size}
      height={size}
      className={className}
      priority
    />
  );
}

export function Logo({ className = "" }) {
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-ink ${className}`}
      aria-label="Dir Khir — accueil"
    >
      <LogoMark size={36} />
      <span className="font-display text-2xl leading-none">Dir Khir</span>
    </Link>
  );
}
