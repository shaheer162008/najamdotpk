interface BrandLogoProps {
  size?: number;
  ariaLabel?: string;
  decorative?: boolean;
  className?: string;
}

export function BrandLogo({
  size = 34,
  ariaLabel,
  decorative = true,
  className,
}: BrandLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : ariaLabel}
      className={className}
    >
      <rect width="64" height="64" rx="15" fill="#1B2CC1" />
      <rect
        className="brand-bar-1"
        x="11"
        y="12"
        width="8"
        height="40"
        rx="4"
        fill="#FFFFFF"
      />
      <rect
        className="brand-bar-2"
        x="22"
        y="17"
        width="8"
        height="18"
        rx="4"
        fill="#FFFFFF"
      />
      <rect
        className="brand-bar-3"
        x="33"
        y="29"
        width="8"
        height="18"
        rx="4"
        fill="#FFD23F"
      />
      <rect
        className="brand-bar-4"
        x="44"
        y="12"
        width="8"
        height="40"
        rx="4"
        fill="#FFFFFF"
      />
    </svg>
  );
}
