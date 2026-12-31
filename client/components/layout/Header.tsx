import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [{ label: "Services", href: "/services" }, { label: "Products / Work", href: "/portfolio" }, { label: "Process", href: "/process" }, { label: "Packages", href: "/packages" }, { label: "Contact", href: "/contact" }];
const whatsapp = "https://wa.me/233544188950?text=Hello%20BEKs%20Build%2C%20I%20would%20like%20to%20discuss%20a%20project.";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location.pathname, location.hash]);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 8); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  return <header className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07182E]/90 text-white backdrop-blur-xl transition-shadow ${scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,.2)]" : ""}`}>
    <nav className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8" aria-label="Main navigation">
      <Link to="/" className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label="BEKs Build home"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#FF7A1A] text-lg font-black text-[#07182E]">B</span><span className="text-base font-extrabold tracking-tight sm:text-lg">BEKs <span className="text-[#FF9A50]">Build</span></span></Link>
      <div className="hidden items-center gap-5 lg:flex">{links.map((link) => <Link key={link.href} to={link.href} className="flex min-h-11 items-center text-sm font-semibold text-slate-300 transition hover:text-white">{link.label}</Link>)}<Link to="/contact" className="inline-flex min-h-11 items-center rounded-lg bg-[#FF7A1A] px-4 text-sm font-extrabold text-[#07182E] hover:bg-[#ed6910]">Start a project</Link><a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with BEKs Build on WhatsApp" className="grid h-11 w-11 place-items-center rounded-lg bg-[#25D366] text-[#052b16]"><MessageCircle size={19}/></a></div>
      <div className="flex items-center gap-2 lg:hidden"><a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid h-11 w-11 place-items-center rounded-lg bg-[#25D366] text-[#052b16]"><MessageCircle size={19}/></a><button className="grid h-11 w-11 place-items-center rounded-lg border border-white/20 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#19C2E6]" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open}>{open ? <X size={20}/> : <Menu size={20}/>}</button></div>
    </nav>
    {open && <div className="border-t border-white/10 bg-[#07182E] px-5 py-3 lg:hidden"><div className="mx-auto flex max-w-7xl flex-col">{links.map((link) => <Link key={link.href} to={link.href} className="flex min-h-12 items-center rounded-lg px-3 text-sm font-semibold text-slate-200 hover:bg-white/5">{link.label}</Link>)}<Link to="/contact" className="mt-2 flex min-h-12 items-center justify-center rounded-lg bg-[#FF7A1A] font-extrabold text-[#07182E]">Start a project</Link></div></div>}
  </header>;
}
