export const tagline = "Built different. Probably without documentation.";

export const heroSubtitle = "Builder of chaotic, useful things.";

export const heroLocation = "Coimbatore, chaotic productivity since forever.";

export const aboutBio =
  "I'm Ashwina. I build things at 2AM and name them like they matter. Frontend, backend, automation, AI logic... I touch everything. I document nothing. I'm a full-stack developer from Coimbatore who takes messy real-world problems and turns them into systems that actually work. Chaotic? Yes. Productive? Also yes.";

export const marqueeSkills =
  "REACT • FIREBASE • N8N AUTOMATION • MYSQL • FIGMA • PROMPT ENGINEERING • AI LOGIC • GITHUB WORKFLOWS • UI/UX • FULL-STACK • ";

export const sleepItems = [
  { text: "Build new projects", style: "text-yellow font-display text-2xl md:text-4xl font-black" },
  {
    text: "Redesign a UI nobody asked me to",
    style: "text-coral font-body text-xl md:text-3xl italic font-medium",
  },
  {
    text: "Automate something for fun",
    style: "text-teal font-display text-2xl md:text-4xl",
  },
  { text: "Plan 3 startups", style: "text-cream font-body text-xl md:text-3xl font-bold" },
  {
    text: "Learn AI at 2AM",
    style: "text-yellow font-display text-3xl md:text-5xl font-black underline decoration-coral decoration-4",
  },
];

export const notGreatAt = [
  { text: "Writing documentation", color: "text-cream" },
  { text: "Sleeping before 2AM", color: "text-yellow" },
  { text: "Having just ONE project at a time", color: "text-coral" },
  { text: "Saying no to a new idea", color: "text-teal" },
  { text: "Keeping my Figma files named properly", color: "text-cream" },
];

export type MagnificentCard = {
  title: string;
  body: string;
  color: string;
  rotate: number;
  minHeight: string;
};

export const magnificentCards: MagnificentCard[] = [
  {
    title: "Frontend",
    color: "#FF4D2E",
    rotate: -2,
    minHeight: "min-h-[300px] md:min-h-[340px]",
    body: "Pixel-perfect UIs, responsive layouts, Figma to code. If it lives in a browser, I'll make it look good and work even better.",
  },
  {
    title: "Apps",
    color: "#F5A623",
    rotate: 1.5,
    minHeight: "min-h-[360px] md:min-h-[400px]",
    body: "Web apps, dashboards, tools people actually want to use. I build things that solve real problems, not just things that look nice in a Figma file.",
  },
  {
    title: "Automation",
    color: "#C084FC",
    rotate: -1,
    minHeight: "min-h-[320px] md:min-h-[380px]",
    body: "n8n workflows, lead routing, GitHub syncs, WhatsApp notifications. If a human is doing it manually, I'm already thinking about how to automate it.",
  },
  {
    title: "Backend",
    color: "#86EFAC",
    rotate: 2,
    minHeight: "min-h-[280px] md:min-h-[320px]",
    body: "Firebase, MySQL, real-time databases, schema design. The behind-the-scenes stuff that makes everything not fall apart.",
  },
  {
    title: "AI Logic",
    color: "#93C5FD",
    rotate: -1.5,
    minHeight: "min-h-[310px] md:min-h-[360px]",
    body: "Translating messy real-world problems into systems. Prompt engineering, heuristic search, building things that think a little.",
  },
];

export type Project = {
  name: string;
  tag: string;
  description: string;
  tech: string[];
  bg: string;
  text: string;
  github?: string;
  comingSoon?: boolean;
};

export const projects: Project[] = [
  {
    name: "SIRO",
    tag: "AI Productivity Tool",
    description:
      "Smart AI-powered time tracking. Monitors work sessions, detects inactivity, automates interventions. Because sometimes you need a system to catch you doomscrolling.",
    tech: ["React", "Firebase", "AI Logic", "Realtime DB", "Automation"],
    bg: "bg-coral",
    text: "text-eggplant",
    github: "https://github.com/shamsundarsk/SiroV2",
  },
  {
    name: "GYON",
    tag: "Collaborative Dev Tool",
    description:
      "A web-based collaborative code editor with real-time editing, AI coding assistance, and team chat. VS Code, but make it social.",
    tech: ["React", "WebSockets", "AI Assist", "Real-time Sync", "Team Chat"],
    bg: "bg-yellow",
    text: "text-eggplant",
    comingSoon: true,
  },
  {
    name: "ENGTRACK",
    tag: "GitHub + WhatsApp Integration",
    description:
      "Bridges your GitHub issues directly to WhatsApp notifications. Because not everyone lives in their email inbox.",
    tech: ["n8n", "GitHub API", "WhatsApp", "Workflow Automation", "CRM Flows"],
    bg: "bg-teal",
    text: "text-eggplant",
    github: "https://github.com/ashwinajaikrishnan07-dot/EngTrack",
  },
];

export const social = {
  linkedin: "https://www.linkedin.com/in/ashwina-jayakrishnan-00b783355/",
  github: "https://github.com/ashwinajaikrishnan07-dot",
  email: "ashwina.jaikrishnan07@gmail.com",
};
