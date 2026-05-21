"use client";

import { useState } from "react";
import type { Project } from "@/data/content";

type ProjectCardProps = Project & {
  index: number;
};

export default function ProjectCard({
  name,
  tag,
  description,
  tech,
  bg,
  text,
  github,
  comingSoon,
  index,
}: ProjectCardProps) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => {
    if (window.matchMedia("(hover: none)").matches) {
      setFlipped((f) => !f);
    }
  };

  return (
    <article
      className={`card-perspective min-h-[85vh] w-full ${flipped ? "is-flipped" : ""}`}
      onClick={handleFlip}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleFlip();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`${name} project card. ${flipped ? "Showing tech stack" : "Tap to flip"}`}
      data-cursor="big"
    >
      <div className="card-inner relative h-full min-h-[85vh] w-full">
        <div
          className={`card-face absolute inset-0 flex flex-col justify-between ${bg} ${text} px-6 py-12 md:px-16 md:py-20`}
        >
          <div className="flex items-start justify-between gap-4">
            <span className="font-body text-sm font-bold uppercase tracking-[0.3em] opacity-80">
              0{index + 1}
            </span>
            <span className="rounded-full border-2 border-current px-4 py-1 font-body text-xs font-bold uppercase md:text-sm">
              {tag}
            </span>
          </div>

          <h3 className="font-display text-[clamp(4rem,18vw,12rem)] font-black leading-[0.85]">
            {name}
          </h3>

          <p className="max-w-2xl font-body text-lg font-medium leading-relaxed md:text-2xl">
            {description}
          </p>

          <p className="font-body text-sm font-bold uppercase tracking-widest opacity-70">
            Hover or tap to flip →
          </p>
        </div>

        <div className="card-face card-back absolute inset-0 flex flex-col justify-center bg-surface text-cream px-6 py-12 md:px-16">
          <p className="font-body text-sm font-bold uppercase tracking-[0.4em] text-coral">
            Tech stack
          </p>
          <h4 className="mt-4 font-display text-5xl font-black text-yellow md:text-7xl">{name}</h4>
          <ul className="mt-10 flex flex-wrap gap-3 md:gap-4">
            {tech.map((t) => (
              <li
                key={t}
                className="rounded-full border-2 border-teal px-5 py-2 font-body text-base font-semibold text-teal md:text-lg"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-github"
                onClick={(e) => e.stopPropagation()}
                data-cursor="big"
              >
                View on GitHub →
              </a>
            )}
            {comingSoon && (
              <span className="rounded-full border-2 border-cream/40 px-5 py-2 font-body text-sm font-bold uppercase tracking-widest text-cream/70">
                Coming soon
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
