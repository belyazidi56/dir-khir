import Link from "next/link";

const variants = {
  primary:
    "bg-henna text-plaster hover:bg-henna-deep active:bg-henna-deep",
  secondary:
    "bg-zellige text-plaster hover:bg-zellige-deep active:bg-zellige-deep",
  outline:
    "border-2 border-ink/80 text-ink hover:bg-ink hover:text-plaster",
  ghost: "text-ink hover:bg-plaster-deep",
  subtle: "bg-plaster text-ink hover:bg-plaster-deep",
  danger: "bg-henna-soft text-henna-deep hover:bg-henna hover:text-plaster",
  /* Variantes pour fonds colorés */
  light: "bg-plaster text-henna hover:bg-white active:bg-white",
  "outline-light":
    "border-2 border-plaster/70 text-plaster hover:bg-plaster/10 active:bg-plaster/10",
};

const sizes = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-13 px-7 text-base",
  sm: "h-9 px-4 text-sm",
};

/**
 * Bouton réutilisable. Passe `href` pour obtenir un <Link>,
 * sinon un <button>.
 */
export function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
