"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutBio, sleepItems } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        x: -120,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
      });
      gsap.from(bioRef.current, {
        x: 80,
        opacity: 0,
        duration: 1,
        delay: 0.15,
        ease: "power4.out",
        scrollTrigger: { trigger: bioRef.current, start: "top 88%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-eggplant px-4 py-24 md:px-8 md:py-32 lg:px-12">
      <h2
        ref={headingRef}
        className="font-display text-[clamp(3rem,12vw,8rem)] font-black leading-[0.9] text-coral"
      >
        WHO IS
        <br />
        <span className="text-cream -ml-2 md:-ml-6">SHE?</span>
      </h2>

      <p
        ref={bioRef}
        className="relative z-10 mt-10 max-w-3xl font-body text-lg leading-relaxed text-cream md:ml-[12vw] md:mt-14 md:text-xl md:leading-relaxed"
      >
        {aboutBio}
      </p>

      <div className="mt-16 md:mt-24">
        <h3 className="font-display text-2xl font-black text-yellow md:text-4xl">
          THINGS I DO INSTEAD OF SLEEPING:
        </h3>
        <div className="mt-6 overflow-hidden border-y-2 border-coral/40 py-6">
          <div className="inline-flex animate-marquee gap-10">
            {[...sleepItems, ...sleepItems].map((item, i) => (
              <span key={`${item.text}-${i}`} className={`shrink-0 px-4 ${item.style}`}>
                {item.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
