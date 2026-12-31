import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const reasons = [
  ["A conversation before a proposal", "We start by understanding the business and the problem the product should solve."],
  ["Clear project scope", "We explain what is included and agree the scope before work begins."],
  ["Design you can review", "You can see and approve the direction before development moves forward."],
  ["Useful technology choices", "We choose tools to fit the project needs and the way the product will be used."],
  ["Updates while we build", "You stay involved as the work takes shape and can review progress."],
  ["Support after launch", "We can help with training, updates and ongoing care after release."],
];

export default function WhyChooseBEKs() {
  return <section className="bg-[#F5F8FC] px-5 py-14 sm:px-8 sm:py-20"><div className="mx-auto max-w-7xl"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{reasons.map(([title,body])=><article key={title} className="rounded-2xl border border-[#E2EAF3] bg-white p-6"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#EAF4FF] text-[#075EB5]"><Check size={20}/></span><h2 className="mt-4 text-lg font-extrabold">{title}</h2><p className="mt-2 text-sm leading-6 text-[#46566B]">{body}</p></article>)}</div><div data-whatsapp-clearance className="mt-12 rounded-3xl bg-[#07182E] p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-9"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#19C2E6]">Products by BEKs Build</p><h2 className="mt-3 text-2xl font-extrabold">BEKTIX and DivineDesk are live.</h2><p className="mt-2 text-sm text-slate-300">See the products we’ve built for shops and ministries.</p></div><Link to="/portfolio" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 font-extrabold text-[#10233B] sm:mt-0">Explore products <ArrowRight size={17}/></Link></div><div data-whatsapp-clearance className="mt-8 text-center"><Link to="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#FF7A1A] px-6 font-extrabold text-[#07182E]"><MessageCircle size={17}/> Start a conversation</Link></div></div></section>;
}
