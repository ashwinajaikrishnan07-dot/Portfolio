"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { social } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.from(headlineRef.current, {
      scale: 0.85,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-coral px-4 py-24 text-eggplant md:px-8 md:py-32 lg:px-12"
    >
      <h2
        ref={headlineRef}
        className="font-display text-[clamp(2.5rem,11vw,8.5rem)] font-black leading-[0.9]"
      >
        LET&apos;S BUILD
        <br />
        SOMETHING WEIRD.
      </h2>

      <p className="mt-8 max-w-xl font-body text-lg font-medium md:text-2xl">
        I&apos;m available for freelance, collabs, and chaotic builds.
      </p>

      <a
        href={`mailto:${social.email}`}
        className="mt-10 inline-block rounded-full bg-eggplant px-10 py-5 font-body text-lg font-bold text-cream transition-colors hover:bg-teal hover:text-cream md:text-xl"
        data-cursor="big"
      >
        GET IN TOUCH →
      </a>

      <nav className="mt-16 flex flex-col gap-6 md:mt-24 md:gap-8" aria-label="Social links">
        <a
          href={social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display text-4xl font-black underline decoration-eggplant decoration-4 underline-offset-8 transition-colors hover:text-teal md:text-6xl"
        >
          LinkedIn
        </a>
        <a
          href={social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display text-4xl font-black underline decoration-eggplant decoration-4 underline-offset-8 transition-colors hover:text-teal md:text-6xl"
        >
          GitHub
        </a>
        <a
          href={`mailto:${social.email}`}
          className="break-all font-display text-4xl font-black underline decoration-eggplant decoration-4 underline-offset-8 transition-colors hover:text-teal md:text-6xl"
        >
          {social.email}
        </a>
      </nav>

      <footer className="mt-20 border-t-2 border-eggplant/30 pt-8 font-body text-sm font-semibold uppercase tracking-widest">
        © {new Date().getFullYear()} Ashwina Jayakrishnan. Built different. Probably without
        documentation.
      </footer>
    </section>
  );
}
