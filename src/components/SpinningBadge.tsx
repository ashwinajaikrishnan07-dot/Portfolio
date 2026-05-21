export default function SpinningBadge({ className = "" }: { className?: string }) {
  const text = "SCROLL TO SEE THE CHAOS • SCROLL TO SEE THE CHAOS • ";

  return (
    <div className={`animate-spin-slow ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="h-28 w-28 md:h-36 md:w-36" role="img">
        <defs>
          <path
            id="badgeCircle"
            d="M 100, 100 m -70, 0 a 70,70 0 1,1 140,0 a 70,70 0 1,1 -140,0"
          />
        </defs>
        <circle cx="100" cy="100" r="68" fill="#0D0D0D" stroke="#E8F5A3" strokeWidth="3" />
        <text
          fill="#F0EDE6"
          fontSize="11"
          fontWeight="700"
          letterSpacing="2.5"
          fontFamily="var(--font-inter), sans-serif"
        >
          <textPath href="#badgeCircle" startOffset="0%">
            {text}
          </textPath>
        </text>
        <text x="100" y="108" textAnchor="middle" fill="#F5A623" fontSize="28">
          ↓
        </text>
      </svg>
    </div>
  );
}
