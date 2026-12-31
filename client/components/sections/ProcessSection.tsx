import { Check, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  { n: "01", title: "Talk", body: "A free WhatsApp consultation to understand your business and what you need.", deliver: "A shared understanding of the project." },
  { n: "02", title: "Plan", body: "We agree the scope, key features and clear project scope before work begins.", deliver: "A clear plan and agreed scope." },
  { n: "03", title: "Design", body: "We shape the experience and get your approval before building.", deliver: "A design direction you can review." },
  { n: "04", title: "Build", body: "We build the agreed experience and keep you updated as it takes shape.", deliver: "A working product for your review." },
  { n: "05", title: "Launch", body: "We help you get started with training and support after launch.", deliver: "A launched product and support options." },
];

export default function ProcessSection() {
  return <section className="bg-[#F5F8FC] px-5 py-14 sm:px-8 sm:py-20"><div className="mx-auto max-w-7xl"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{steps.map((s,i)=><article key={s.n} className="relative rounded-2xl border border-[#E2EAF3] bg-white p-6">{i<steps.length-1&&<span aria-hidden className="absolute left-14 right-[-1rem] top-10 hidden h-px bg-[#B9D7F5] lg:block"/>}<span className="relative grid h-10 w-10 place-items-center rounded-full bg-[#EAF4FF] text-xs font-extrabold text-[#075EB5]">{s.n}</span><h2 className="mt-5 text-xl font-extrabold">{s.title}</h2><p className="mt-2 text-sm leading-6 text-[#46566B]">{s.body}</p><p className="mt-5 border-t border-[#E2EAF3] pt-4 text-xs font-bold uppercase tracking-wide text-[#075EB5]">You get</p><p className="mt-1 text-sm text-[#334860]">{s.deliver}</p></article>)}</div><div data-whatsapp-clearance className="mt-10 rounded-3xl bg-[#0D2B4D] p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-9"><div><h2 className="text-2xl font-extrabold">Have a project in mind?</h2><p className="mt-2 text-sm text-slate-300">We can start with a conversation and work out what fits.</p></div><Link to="/contact" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#FF7A1A] px-5 font-extrabold text-[#07182E] sm:mt-0"><MessageCircle size={17}/> Talk to us</Link></div></div></section>;
}
