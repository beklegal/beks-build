import { type ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { TechnologyBackdrop } from "@/components/motion/TechnologyBackdrop";

export function DedicatedPage({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return <div className="min-h-screen bg-slate-950 text-white"><Header /><main>
    <section className="relative isolate overflow-hidden px-4 pb-16 pt-36 sm:px-6 lg:px-8"><TechnologyBackdrop /><Reveal className="relative mx-auto max-w-4xl text-center" y={38}><p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-neon-cyan">{eyebrow}</p><h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">{title}</h1><p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p></Reveal></section>
    <div className="relative">{children}</div>
  </main><Footer /></div>;
}
