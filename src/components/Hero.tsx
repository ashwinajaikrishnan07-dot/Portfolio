"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SpinningBadge from "./SpinningBadge";
import { heroLocation, heroSubtitle, tagline } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

const nameSize = "text-[clamp(100px,15vw,180px)]";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const locRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from([line1Ref.current, line2Ref.current], {
        y: 120,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power4.out",
      });

      gsap.from([subRef.current, locRef.current], {
        opacity: 0,
        y: 40,
        delay: 0.5,
        duration: 0.9,
        stagger: 0.12,
      });

      gsap.to(contentRef.current, {
        y: 140,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="stripe-hero relative flex min-h-screen flex-col justify-end overflow-hidden pb-8 pt-24 md:pb-12"
    >
      <div ref={contentRef} className="relative z-10 px-4 md:px-8 lg:px-12">
        <p className="mb-4 font-body text-sm font-bold uppercase tracking-[0.35em] text-yellow md:text-base">
          {tagline}
        </p>

        <h1 className="font-display font-black leading-[0.82] tracking-tight">
          <span ref={line1Ref} className={`block ${nameSize} text-cream`}>
            ASHWINA
          </span>
          <span ref={line2Ref} className={`text-name-outline block ${nameSize}`}>
            JAYAKRISHNAN
          </span>
        </h1>

        <p
          ref={subRef}
          className="mt-6 max-w-2xl font-body text-lg font-semibold text-cream md:mt-10 md:text-2xl"
        >
          {heroSubtitle}
        </p>

        <p
          ref={locRef}
          className="mt-3 max-w-xl font-accent text-base font-light italic tracking-wide text-cream/55 md:text-xl"
        >
          {heroLocation}
        </p>
      </div>

      <SpinningBadge className="absolute bottom-10 right-6 z-20 md:bottom-16 md:right-16" />

      <div
        className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-yellow/15 blur-3xl"
        aria-hidden
      />
    </section>
  );
}
