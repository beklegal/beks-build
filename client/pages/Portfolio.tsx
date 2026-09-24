import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, Layers3, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Reveal, staggerContainer, staggerItem } from "@/components/motion/Reveal";

type Category = "All" | "Web" | "Mobile" | "E-commerce" | "UI/UX" | "Systems";
type Project = {
  title: string;
  category: Exclude<Category, "All">;
  tagline: string;
  overview: string;
  services: string[];
  technology: string[];
  outcome: string;
  accent: "blue" | "cyan" | "purple";
};

const projects: Project[] = [
  { title: "Atlas Commerce", category: "E-commerce", tagline: "A high-conversion storefront for a growing lifestyle brand.", overview: "A concept commerce experience designed around rapid product discovery, focused checkout, and a premium mobile-first shopping flow.", services: ["Product strategy", "UI/UX design", "Web development"], technology: ["React", "TypeScript", "Stripe"], outcome: "Designed to make browsing, buying, and returning feel effortless.", accent: "cyan" },
  { title: "Nexus Health", category: "Mobile", tagline: "A calm, connected wellness companion.", overview: "A mobile product concept that helps people turn health goals into simple, consistent daily actions.", services: ["Mobile product design", "App development", "Systems design"], technology: ["React Native", "Node.js", "PostgreSQL"], outcome: "Turns complex progress into a clear daily dashboard.", accent: "purple" },
  { title: "Pulse Analytics", category: "Systems", tagline: "Decision-ready insight for modern teams.", overview: "A business intelligence dashboard concept that brings live performance, operational health, and growth signals into one focused workspace.", services: ["Dashboard design", "Data visualization", "Platform engineering"], technology: ["React", "Express", "Charts"], outcome: "Built to surface the next best action in seconds.", accent: "blue" },
  { title: "Horizon Studio", category: "Web", tagline: "A cinematic digital home for a creative practice.", overview: "A brand-forward website concept that balances visual storytelling, service clarity, and an easy route to enquiry.", services: ["Brand direction", "UI/UX design", "Web development"], technology: ["React", "Tailwind CSS", "Vite"], outcome: "Transforms a portfolio into an immersive introduction.", accent: "cyan" },
  { title: "Flow Finance", category: "UI/UX", tagline: "Financial clarity, designed for confidence.", overview: "A fintech interface concept that makes money movement and account health legible without overwhelming the customer.", services: ["UX research", "Interface design", "Design systems"], technology: ["Figma", "React", "Design tokens"], outcome: "Makes essential numbers readable at a glance.", accent: "purple" },
  { title: "FieldOps", category: "Systems", tagline: "A command centre for distributed operations.", overview: "An operations platform concept for managing tasks, teams, and real-time updates across a fast-moving field workforce.", services: ["Service design", "Web application", "Cloud architecture"], technology: ["TypeScript", "Node.js", "AWS"], outcome: "Connects field teams with the information they need to act.", accent: "blue" },
];

const categories: Category[] = ["All", "Web", "Mobile", "E-commerce", "UI/UX", "Systems"];
const accentStyles = { blue: "from-neon-blue/30 via-blue-500/10", cyan: "from-neon-cyan/30 via-cyan-400/10", purple: "from-neon-purple/30 via-purple-500/10" };

function Mockup({ project }: { project: Project }) {
  const Icon = project.category === "Mobile" ? Smartphone : project.category === "Systems" ? Layers3 : Code2;
  return <div className={`relative h-52 overflow-hidden rounded-t-xl bg-gradient-to-br ${accentStyles[project.accent]} to-slate-950 p-5`}>
    <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
    <div className="relative mx-auto h-full max-w-[285px] rounded-lg border border-white/20 bg-slate-950/80 p-3 shadow-2xl backdrop-blur">
      <div className="mb-4 flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/80" /><span className="h-2 w-2 rounded-full bg-yellow-300/80" /><span className="h-2 w-2 rounded-full bg-neon-cyan/80" /></div>
      <div className="flex items-start justify-between"><div><div className="h-2 w-20 rounded bg-white/75" /><div className="mt-2 h-1.5 w-14 rounded bg-slate-500" /></div><Icon className="h-6 w-6 text-neon-cyan" /></div>
      <div className="mt-6 grid grid-cols-3 gap-2"><div className="h-12 rounded bg-white/10" /><div className="h-12 rounded bg-neon-cyan/15" /><div className="h-12 rounded bg-white/10" /></div>
      <div className="mt-3 h-2 w-full rounded bg-white/10" /><div className="mt-2 h-2 w-3/4 rounded bg-white/10" />
    </div>
  </div>;
}

export default function Portfolio() {
  const [category, setCategory] = useState<Category>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();
  const filteredProjects = useMemo(() => category === "All" ? projects : projects.filter((project) => project.category === category), [category]);

  return <div className="min-h-screen bg-gradient-to-b from-slate-950 to-black text-white"><Header />
    <main>
      <section className="relative isolate overflow-hidden px-4 pb-20 pt-40 sm:px-6 lg:px-8">
        <div aria-hidden className="absolute -left-32 top-12 -z-10 h-96 w-96 rounded-full bg-neon-blue/10 blur-3xl" />
        <div aria-hidden className="absolute -right-28 top-32 -z-10 h-96 w-96 rounded-full bg-neon-purple/10 blur-3xl" />
        <Reveal className="mx-auto max-w-5xl text-center"><p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-neon-cyan">Selected concepts</p><h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">Built for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple">next big move.</span></h1><p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-slate-300">A selection of product concepts that show how BEKs Build combines strategy, design, and engineering.</p></Reveal>
      </section>
      <section className="px-4 pb-24 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex flex-wrap justify-center gap-3">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${category === item ? "border-neon-cyan bg-neon-cyan/15 text-neon-cyan shadow-glow-cyan" : "border-slate-700 bg-slate-900/60 text-slate-300 hover:border-neon-blue hover:text-white"}`}>{item}</button>)}</Reveal>
        <motion.div layout variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.08 }} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{filteredProjects.map((project) => <motion.article layout key={project.title} variants={staggerItem} exit={{ opacity: 0, scale: 0.94 }} whileHover={reduceMotion ? {} : { y: -10, scale: 1.015 }} className="group overflow-hidden rounded-xl border border-slate-700/70 bg-slate-900/70 shadow-xl transition-colors hover:border-neon-cyan/70"><Mockup project={project} /><div className="p-6"><p className="text-sm font-medium text-neon-cyan">{project.category}</p><h2 className="mt-2 text-2xl font-bold">{project.title}</h2><p className="mt-3 min-h-12 text-slate-400">{project.tagline}</p><button onClick={() => setSelectedProject(project)} className="mt-6 inline-flex items-center gap-2 font-semibold text-white transition-colors group-hover:text-neon-cyan">View concept <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button></div></motion.article>)}</AnimatePresence>
        </motion.div>
        <Reveal className="mt-20 rounded-2xl border border-neon-cyan/30 bg-slate-900/70 p-10 text-center glassmorphism-lg"><h2 className="text-3xl font-bold">Have a real project in mind?</h2><p className="mx-auto mt-4 max-w-xl text-slate-300">Let’s build an experience that belongs in your own showcase.</p><Link to="/contact" className="mt-7 inline-flex rounded-lg bg-gradient-to-r from-neon-blue to-neon-cyan px-7 py-3 font-bold text-slate-950 transition-transform hover:scale-105">Start a conversation</Link></Reveal>
      </div></section>
    </main><Footer />
    <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>{selectedProject && <DialogContent className="max-w-2xl border-neon-cyan/40 bg-slate-950 text-white"><DialogHeader><p className="text-sm font-semibold text-neon-cyan">{selectedProject.category} concept</p><DialogTitle className="text-3xl">{selectedProject.title}</DialogTitle><DialogDescription className="text-base leading-relaxed text-slate-300">{selectedProject.overview}</DialogDescription></DialogHeader><div className="grid gap-6 sm:grid-cols-2"><div><h3 className="mb-3 font-semibold text-white">Services</h3><ul className="space-y-2 text-slate-300">{selectedProject.services.map((service) => <li key={service}>• {service}</li>)}</ul></div><div><h3 className="mb-3 font-semibold text-white">Technology</h3><div className="flex flex-wrap gap-2">{selectedProject.technology.map((tech) => <span key={tech} className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-3 py-1 text-sm text-neon-cyan">{tech}</span>)}</div></div></div><p className="border-t border-slate-800 pt-5 text-slate-300"><span className="font-semibold text-white">Design intention: </span>{selectedProject.outcome}</p></DialogContent>}</Dialog>
  </div>;
}
