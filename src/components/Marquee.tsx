type MarqueeProps = {
  text: string;
  className?: string;
  reverse?: boolean;
};

export default function Marquee({ text, className = "", reverse = false }: MarqueeProps) {
  const anim = reverse ? "animate-marquee-reverse" : "animate-marquee";

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`inline-flex ${anim}`}>
        <span className="mx-8 shrink-0">{text}</span>
        <span className="mx-8 shrink-0" aria-hidden>
          {text}
        </span>
        <span className="mx-8 shrink-0" aria-hidden>
          {text}
        </span>
        <span className="mx-8 shrink-0" aria-hidden>
          {text}
        </span>
      </div>
    </div>
  );
}
