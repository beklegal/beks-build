import { type ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";

export function DedicatedPage({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode; image?: string; imageAlt?: string }) {
  return <div className="min-h-screen overflow-x-hidden bg-[#F5F8FC] text-[#10233B]"><Header /><main><section className="hero-grid relative overflow-hidden bg-[#07182E] pt-32 text-white"><div aria-hidden className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#0B84FF]/15 blur-3xl"/><div className="relative mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20"><p className="eyebrow text-[#19C2E6]">{eyebrow}</p><h1 className="display-title mt-5 max-w-4xl text-balance text-white">{title}</h1><p className="section-copy mt-5 max-w-2xl text-slate-100">{description}</p><div className="mt-7 flex flex-wrap gap-3" data-whatsapp-clearance><Link to="/contact" className="inline-flex min-h-12 items-center rounded-xl bg-[#FF7A1A] px-5 font-extrabold text-[#07182E]">Start a project</Link><a href="https://wa.me/233544188950?text=Hello%20BEKs%20Build%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/30 px-5 font-bold text-white hover:bg-white/5"><MessageCircle size={18}/> Chat on WhatsApp</a></div></div></section>{children}</main><Footer /></div>;
}
