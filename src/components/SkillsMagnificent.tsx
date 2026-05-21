"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { magnificentCards } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function SkillsMagnificent() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stripesRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const magnificentWrapRef = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (
        pinRef.current &&
        line1Ref.current &&
        magnificentWrapRef.current &&
        line3Ref.current &&
        stripesRef.current
      ) {
        if (reduced) {
          gsap.set(line1Ref.current, { opacity: 1, y: 0 });
          gsap.set(magnificentWrapRef.current, { scale: 1 });
          gsap.set(line3Ref.current, { opacity: 1, y: 0 });
          gsap.set(stripesRef.current, { scale: 1, x: 0 });
        } else {
        gsap.set(line1Ref.current, { opacity: 0, y: 24 });
        gsap.set(magnificentWrapRef.current, { scale: 0.3 });
        gsap.set(line3Ref.current, { opacity: 0, y: -16 });
        gsap.set(stripesRef.current, { scale: 1, x: 0 });

        const headingTl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: "+=150%",
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        headingTl
          .to(line1Ref.current, {
            opacity: 1,
            y: 0,
            duration: 0.18,
            ease: "power2.out",
          })
          .to(
            magnificentWrapRef.current,
            {
              scale: 1,
              duration: 0.55,
              ease: "power2.inOut",
            },
            0.06
          )
          .to(
            stripesRef.current,
            {
              scale: 1.14,
              x: -48,
              duration: 0.55,
              ease: "power1.inOut",
            },
            0.06
          )
          .to(
            line3Ref.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.22,
              ease: "power2.out",
            },
            0.68
          );
        }
      }

      const cards = cardsRef.current?.querySelectorAll("[data-skill-card]");
      if (!cards?.length) return;

      gsap.from(cards, {
        y: 120,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 88%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip bg-eggplant"
      aria-labelledby="magnificent-heading"
    >
      {/* Pinned scroll sequence: heading grows toward viewer */}
      <div
        ref={pinRef}
        className="relative flex h-screen w-full items-center justify-center overflow-hidden"
      >
        <div
          ref={stripesRef}
          className="stripe-magnificent absolute inset-0 origin-center will-change-transform"
          aria-hidden
        />

        <header className="relative z-10 flex w-full max-w-[100vw] flex-col items-center px-4 text-center">
          <p
            ref={line1Ref}
            className="font-display text-[20px] font-light leading-none text-cream/90"
          >
            Things I&apos;m
          </p>

          <div
            ref={magnificentWrapRef}
            className="origin-center will-change-transform"
          >
            <h2
              id="magnificent-heading"
              className="font-display text-[clamp(120px,18vw,200px)] font-black uppercase leading-[0.88] tracking-tight text-cream"
            >
              MAGNIFICENT
            </h2>
          </div>

          <p
            ref={line3Ref}
            className="font-display text-[20px] font-light leading-none text-cream/90"
          >
            at building
          </p>
        </header>
      </div>

      {/* Cards scroll up over the heading after pin releases */}
      <div
        ref={cardsRef}
        className="magnificent-cards relative z-30 -mt-[22vh] flex items-end gap-5 overflow-x-auto overflow-y-visible px-4 pb-14 pt-2 md:-mt-[28vh] md:justify-center md:gap-6 md:overflow-visible md:px-8 md:pb-20"
      >
        {magnificentCards.map((card) => (
          <article
            key={card.title}
            data-skill-card
            style={{
              backgroundColor: card.color,
              transform: `rotate(${card.rotate}deg)`,
            }}
            className={`magnificent-card shrink-0 ${card.minHeight} w-[min(78vw,260px)] snap-center p-6 md:w-[220px] md:p-7 lg:w-[240px]`}
          >
            <h3 className="font-display text-3xl font-black leading-none text-[#0D0D0D] md:text-4xl">
              {card.title}
            </h3>
            <p className="mt-6 font-body text-sm font-medium leading-relaxed text-[#0D0D0D] md:text-[0.95rem]">
              {card.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
