import Marquee from "./Marquee";
import { notGreatAt } from "@/data/content";

export default function NotGreatAt() {
  const row2 = [...notGreatAt].reverse().map((item) => `${item.text} • `).join("");

  return (
    <section className="relative overflow-hidden border-t-4 border-yellow bg-eggplant py-24 md:py-32">
      <h2 className="mb-12 px-4 font-display text-[clamp(2rem,8vw,5rem)] font-black leading-tight text-cream md:px-8">
        THINGS I&apos;M... AH...
        <br />
        <span className="text-coral">NOT SO GREAT AT</span>
      </h2>

      <div className="space-y-8 md:space-y-12">
        <div className="overflow-hidden">
          <div className="inline-flex animate-marquee whitespace-nowrap">
            {notGreatAt.map((item) => (
              <span
                key={`r1-${item.text}`}
                className={`mx-8 shrink-0 font-display text-4xl font-black md:text-7xl lg:text-8xl ${item.color}`}
              >
                {item.text}
                <span className="mx-4 text-coral">/</span>
              </span>
            ))}
            {notGreatAt.map((item) => (
              <span
                key={`r1b-${item.text}`}
                className={`mx-8 shrink-0 font-display text-4xl font-black md:text-7xl lg:text-8xl ${item.color}`}
                aria-hidden
              >
                {item.text}
                <span className="mx-4 text-coral">/</span>
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden font-display text-3xl font-black text-yellow md:text-6xl">
          <Marquee text={row2} reverse />
        </div>

        <div className="overflow-hidden opacity-90">
          <div className="inline-flex animate-marquee-reverse whitespace-nowrap">
            {notGreatAt.map((item) => (
              <span
                key={`r3-${item.text}`}
                className={`mx-10 shrink-0 font-body text-2xl font-bold italic md:text-5xl ${item.color}`}
              >
                {item.text} ~
              </span>
            ))}
            {notGreatAt.map((item) => (
              <span
                key={`r3b-${item.text}`}
                className={`mx-10 shrink-0 font-body text-2xl font-bold italic md:text-5xl ${item.color}`}
                aria-hidden
              >
                {item.text} ~
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
