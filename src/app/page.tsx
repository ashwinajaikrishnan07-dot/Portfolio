import Hero from "@/components/Hero";
import SkillsStrip from "@/components/SkillsStrip";
import About from "@/components/About";
import SkillsMagnificent from "@/components/SkillsMagnificent";
import Projects from "@/components/Projects";
import NotGreatAt from "@/components/NotGreatAt";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <SkillsStrip />
      <About />
      <SkillsMagnificent />
      <Projects />
      <NotGreatAt />
      <Contact />
    </main>
  );
}
