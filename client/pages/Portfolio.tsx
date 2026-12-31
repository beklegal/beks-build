import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, Layers3, Smartphone, MessageCircle } from "lucide-react";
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
  image: string;
};

const projects: Project[] = [
  { title: "Atlas Commerce", category: "E-commerce", tagline: "A high-conversion storefront for a growing lifestyle brand.", overview: "A concept commerce experience designed around rapid product discovery, focused checkout, and a premium mobile-first shopping flow.", services: ["Product strategy", "UI/UX design", "Web development"], technology: ["React", "TypeScript", "Stripe"], outcome: "Designed to make browsing, buying, and returning feel effortless.", accent: "cyan", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80" },
  { title: "Nexus Health", category: "Mobile", tagline: "A calm, connected wellness companion.", overview: "A mobile product concept that helps people turn health goals into simple, consistent daily actions.", services: ["Mobile product design", "App development", "Systems design"], technology: ["React Native", "Node.js", "PostgreSQL"], outcome: "Turns complex progress into a clear daily dashboard.", accent: "purple", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80" },
  { title: "Pulse Analytics", category: "Systems", tagline: "Decision-ready insight for modern teams.", overview: "A business intelligence dashboard concept that brings live performance, operational health, and growth signals into one focused workspace.", services: ["Dashboard design", "Data visualization", "Platform engineering"], technology: ["React", "Express", "Charts"], outcome: "Built to surface the next best action in seconds.", accent: "blue", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80" },
  { title: "Horizon Studio", category: "Web", tagline: "A cinematic digital home for a creative practice.", overview: "A brand-forward website concept that balances visual storytelling, service clarity, and an easy route to enquiry.", services: ["Brand direction", "UI/UX design", "Web development"], technology: ["React", "Tailwind CSS", "Vite"], outcome: "Transforms a portfolio into an immersive introduction.", accent: "cyan", image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80" },
  { title: "Flow Finance", category: "UI/UX", tagline: "Financial clarity, designed for confidence.", overview: "A fintech interface concept that makes money movement and account health legible without overwhelming the customer.", services: ["UX research", "Interface design", "Design systems"], technology: ["Figma", "React", "Design tokens"], outcome: "Makes essential numbers readable at a glance.", accent: "purple", image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80" },
  { title: "FieldOps", category: "Systems", tagline: "A command centre for distributed operations.", overview: "An operations platform concept for managing tasks, teams, and real-time updates across a fast-moving field workforce.", services: ["Service design", "Web application", "Cloud architecture"], technology: ["TypeScript", "Node.js", "AWS"], outcome: "Connects field teams with the information they need to act.", accent: "blue", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80" },
];

const categories: Category[] = ["All", "Web", "Mobile", "E-commerce", "UI/UX", "Systems"];
const accentStyles = { blue: "from-neon-blue/30 via-blue-500/10", cyan: "from-neon-cyan/30 via-cyan-400/10", purple: "from-neon-purple/30 via-purple-500/10" };

function Mockup({ project }: { project: Project }) {
  const Icon = project.category === "Mobile" ? Smartphone : project.category === "Systems" ? Layers3 : Code2;
  return <div className={`relative h-52 overflow-hidden rounded-t-xl bg-gradient-to-br ${accentStyles[project.accent]} to-[#0b1220] p-5`}>
    <img src={project.image} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-500 group-hover:scale-110" />
    <div className="absolute inset-0 bg-[#0b1220]/40" />
    <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
    <div className="relative mx-auto h-full max-w-[285px] rounded-lg border border-white/20 bg-[#0b1220]/80 p-3 shadow-2xl backdrop-blur">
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

  return <div className="min-h-screen bg-[#F5F8FC] text-[#10233B]"><Header />
    <main>
      <section className="relative isolate overflow-hidden px-4 pb-20 pt-40 sm:px-6 lg:px-8">
        <div aria-hidden className="absolute -left-32 top-12 -z-10 h-96 w-96 rounded-full bg-neon-blue/10 blur-3xl" />
        <div aria-hidden className="absolute -right-28 top-32 -z-10 h-96 w-96 rounded-full bg-neon-purple/10 blur-3xl" />
        <Reveal className="mx-auto max-w-5xl text-center"><p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#075EB5]">Products & work</p><h1 className="text-5xl font-bold tracking-tight text-[#10233B] sm:text-6xl lg:text-7xl">Built for the <span className="text-[#9A3D00]">work ahead.</span></h1><p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-[#334155]">Explore BEKs Build products already in use, then browse interface concepts further down the page.</p></Reveal>
      </section>
      <section data-whatsapp-clearance className="px-5 pb-16 sm:px-8"><div className="mx-auto max-w-7xl"><p className="eyebrow">Real products, already live</p><div className="mt-6 grid gap-5 lg:grid-cols-2"><article className="rounded-3xl border border-[#E2EAF3] bg-white p-7 shadow-sm sm:p-9"><span className="text-xs font-extrabold tracking-widest text-[#075EB5]">ONLINE POS & SHOP MANAGEMENT</span><h2 className="mt-3 text-3xl font-extrabold">BEKTIX</h2><p className="mt-2 text-[#334155]">Fast sales, inventory, staff and daily reports in one shop management product.</p><div className="mt-6 flex flex-wrap gap-3"><a href="https://bektix.vercel.app" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#075EB5] px-4 font-bold text-white">Visit BEKTIX <ArrowRight size={16}/></a><a href="https://wa.me/233544188950?text=Hello%20BEKs%20Build%2C%20I%20would%20like%20to%20ask%20for%20a%20BEKTIX%20demo." target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#25D366] px-4 font-bold text-[#052b16]"><MessageCircle size={16}/> Ask for a demo</a></div></article><article className="rounded-3xl border border-[#E2EAF3] bg-white p-7 shadow-sm sm:p-9"><span className="text-xs font-extrabold tracking-widest text-[#0B84FF]">CHURCH & MINISTRY WORKSPACE</span><h2 className="mt-3 text-3xl font-extrabold">DivineDesk</h2><p className="mt-2 text-[#334155]">Member care, giving, events, attendance and leadership reporting for ministries.</p><a href="https://divine-desk.vercel.app" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0D2B4D] px-4 font-bold text-white">Visit DivineDesk <ArrowRight size={16}/></a></article></div></div></section>
      <section className="px-5 pb-8 pt-5 sm:px-8"><div className="mx-auto max-w-7xl"><p className="eyebrow">Concepts</p><h2 className="mt-3 text-3xl font-extrabold">Interface explorations</h2><p className="mt-2 text-[#334155]">These six concept projects are illustrative design explorations, not client work.</p></div></section>
      <section data-whatsapp-clearance className="px-4 pb-24 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 flex flex-wrap justify-center gap-3">{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${category === item ? "border-neon-cyan bg-neon-cyan/15 text-neon-cyan shadow-glow-cyan" : "border-[#334155] bg-[#101a2d]/60 text-[#cbd5e1] hover:border-neon-blue hover:text-[#f8fafc]"}`}>{item}</button>)}</Reveal>
        <motion.div layout variants={staggerContainer} initial="visible" whileInView="visible" viewport={{ once: true, amount: 0.08 }} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">{filteredProjects.map((project) => <motion.article layout key={project.title} variants={staggerItem} exit={{ opacity: 0, scale: 0.94 }} whileHover={reduceMotion ? {} : { y: -10, scale: 1.015 }} className="group overflow-hidden rounded-xl border border-[#334155]/70 bg-[#101a2d]/70 shadow-xl transition-colors hover:border-neon-cyan/70"><Mockup project={project} /><div className="p-6"><p className="text-sm font-medium text-neon-cyan">{project.category}</p><h2 className="mt-2 text-2xl font-bold">{project.title}</h2><p className="mt-3 min-h-12 text-slate-300">{project.tagline}</p><button onClick={() => setSelectedProject(project)} className="mt-6 inline-flex items-center gap-2 font-semibold text-[#f8fafc] transition-colors group-hover:text-neon-cyan">View concept <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button></div></motion.article>)}</AnimatePresence>
        </motion.div>
        <Reveal className="mt-20 rounded-2xl border border-neon-cyan/30 bg-[#101a2d]/70 p-10 text-center glassmorphism-lg"><h2 className="text-3xl font-bold">Have a real project in mind?</h2><p className="mx-auto mt-4 max-w-xl text-[#cbd5e1]">Let us discuss what you need for your business.</p><Link to="/contact" className="mt-7 inline-flex rounded-lg bg-gradient-to-r from-neon-blue to-neon-cyan px-7 py-3 font-bold text-slate-950 transition-transform hover:scale-105">Start a conversation</Link></Reveal>
      </div></section>
    </main><Footer />
    <Dialog open={selectedProject !== null} onOpenChange={(open) => !open && setSelectedProject(null)}>{selectedProject && <DialogContent className="max-w-2xl border-neon-cyan/40 bg-[#0b1220] text-[#f8fafc]"><DialogHeader><p className="text-sm font-semibold text-neon-cyan">{selectedProject.category} concept</p><DialogTitle className="text-3xl">{selectedProject.title}</DialogTitle><DialogDescription className="text-base leading-relaxed text-[#cbd5e1]">{selectedProject.overview}</DialogDescription></DialogHeader><div className="grid gap-6 sm:grid-cols-2"><div><h3 className="mb-3 font-semibold text-[#f8fafc]">Services</h3><ul className="space-y-2 text-[#cbd5e1]">{selectedProject.services.map((service) => <li key={service}>- {service}</li>)}</ul></div><div><h3 className="mb-3 font-semibold text-[#f8fafc]">Technology</h3><div className="flex flex-wrap gap-2">{selectedProject.technology.map((tech) => <span key={tech} className="rounded-full border border-neon-blue/30 bg-neon-blue/10 px-3 py-1 text-sm text-neon-cyan">{tech}</span>)}</div></div></div><p className="border-t border-slate-800 pt-5 text-[#cbd5e1]"><span className="font-semibold text-[#f8fafc]">Design intention: </span>{selectedProject.outcome}</p></DialogContent>}</Dialog>
  </div>;
}
