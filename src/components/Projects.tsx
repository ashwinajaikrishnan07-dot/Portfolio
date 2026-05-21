"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.from(headingRef.current, {
      y: 80,
      opacity: 0,
      duration: 1,
      scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
    });
  }, []);

  return (
    <section className="bg-eggplant">
      <div className="px-4 py-20 md:px-8 md:py-28">
        <h2
          ref={headingRef}
          className="font-display text-[clamp(2.5rem,10vw,6rem)] font-black text-cream"
        >
          PROJECTS
          <span className="mt-2 block font-body text-xl font-bold tracking-wide text-coral md:text-2xl">
            flip the cards. peek the stack.
          </span>
        </h2>
      </div>

      <div className="flex flex-col">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} {...p} index={i} />
        ))}
      </div>
    </section>
  );
}
