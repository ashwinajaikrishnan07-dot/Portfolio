import { marqueeSkills } from "@/data/content";

export default function SkillsStrip() {
  return (
    <section className="border-y-4 border-coral bg-eggplant py-5 md:py-6" aria-label="Skills ticker">
      <p className="font-body text-xs font-bold uppercase tracking-widest text-teal px-4 mb-2 md:px-8">
        Stack & chaos fuel
      </p>
      <div className="font-body text-2xl font-black uppercase tracking-wide text-coral md:text-4xl lg:text-5xl">
        <div className="overflow-hidden whitespace-nowrap">
          <div className="inline-flex animate-marquee">
            <span className="mx-6 shrink-0">{marqueeSkills}</span>
            <span className="mx-6 shrink-0" aria-hidden>
              {marqueeSkills}
            </span>
            <span className="mx-6 shrink-0" aria-hidden>
              {marqueeSkills}
            </span>
            <span className="mx-6 shrink-0" aria-hidden>
              {marqueeSkills}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
