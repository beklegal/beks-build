import { ArrowDown, ArrowRight, BarChart3, Check, MessageCircle, ShoppingBag, Users } from "lucide-react";

const whatsapp = "https://wa.me/233544188950?text=Hello%20BEKs%20Build%2C%20I%20would%20like%20to%20discuss%20a%20project.";

export default function HeroSection() {
  return <section className="hero-grid relative overflow-hidden bg-[#07182E] pt-28 text-white sm:pt-32">
    <div aria-hidden className="hero-glow absolute -right-36 top-10 h-[34rem] w-[34rem] rounded-full bg-[#0B84FF]/20 blur-[100px]" />
    <div className="relative mx-auto grid w-full min-w-0 max-w-7xl grid-cols-1 gap-14 overflow-hidden px-5 pb-20 pt-12 sm:px-8 sm:pb-28 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-10 lg:pt-20">
      <div className="relative z-10 min-w-0">
        <p className="eyebrow mb-6 text-[#19C2E6]">Websites · Apps · Business systems — Ghana</p>
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-[-.055em] sm:text-6xl lg:text-[4.25rem]">We build software that helps your business <span className="text-[#FF7A1A]">sell, serve and grow.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">Websites, mobile apps and business systems for Ghanaian businesses. WhatsApp-first, mobile-friendly and built around the way your team works.</p>
        <div className="mt-8 flex min-w-0 flex-wrap gap-3">
          <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-extrabold text-[#052b16] transition hover:bg-[#56e483]"><MessageCircle size={18} /> Chat on WhatsApp</a>
          <a href="#products" className="inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-center text-sm font-bold text-white transition hover:border-white/70 hover:bg-white/5">See what we have built <ArrowRight className="shrink-0" size={17} /></a>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-200"><span className="flex items-center gap-2"><Check size={16} className="text-[#19C2E6]" /> Mobile Money-ready</span><span className="flex items-center gap-2"><Check size={16} className="text-[#19C2E6]" /> WhatsApp-first</span><span className="flex items-center gap-2"><Check size={16} className="text-[#19C2E6]" /> Fast on mobile data</span><span className="flex items-center gap-2"><Check size={16} className="text-[#19C2E6]" /> Local support</span></div>
      </div>
      <div className="relative mx-auto w-full min-w-0 max-w-[550px] lg:ml-auto">
        <div aria-hidden className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#0B84FF]/25 to-[#19C2E6]/5 blur-2xl" />
        <div className="relative w-full min-w-0 overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#0D2B4D]/90 p-4 shadow-[0_30px_90px_rgba(0,0,0,.3)] sm:p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#19C2E6]">BEKTIX preview</p><h2 className="mt-1 text-lg font-bold">Shop overview</h2></div><span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200">Sample dashboard</span></div>
          <div className="mt-5 grid min-w-0 grid-cols-3 gap-2.5 sm:gap-3">{[{ label: "Sales", icon: BarChart3 }, { label: "Orders", icon: ShoppingBag }, { label: "Customers", icon: Users }].map(({ label, icon: Icon }) => <div key={label} className="min-w-0 rounded-xl border border-white/10 bg-[#07182E]/55 p-2.5 sm:p-4"><Icon size={17} className="text-[#19C2E6]" /><p className="mt-3 break-words text-sm font-bold text-white">{label}</p><p className="mt-1 text-xs leading-4 text-slate-200">Shop reporting</p></div>)}</div>
          <div className="mt-4 rounded-xl border border-white/10 bg-[#07182E]/55 p-4 sm:p-5"><div className="flex items-center justify-between"><div><p className="text-sm font-bold">Sales activity</p><p className="mt-1 text-xs text-slate-200">Illustrative reporting preview</p></div><span className="text-xs font-semibold text-[#19C2E6]">Weekly view</span></div><div className="mt-5 flex h-28 items-end gap-2 border-b border-l border-white/15 px-2 pb-0 sm:h-36">{[35,54,43,72,58,83,66,94,74,88,61,78].map((height, i) => <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-[#0B84FF] to-[#19C2E6] opacity-80" style={{ height: `${height}%` }} />)}</div><div className="mt-2 flex justify-between text-xs text-slate-200"><span>Mon</span><span>Wed</span><span>Fri</span><span>Sun</span></div></div>
        </div>
        <a href="#services" className="mx-auto mt-8 flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-slate-200 hover:text-white lg:mx-0 lg:ml-auto">Explore what we do <ArrowDown size={14} /></a>
      </div>
    </div>
  </section>;
}
