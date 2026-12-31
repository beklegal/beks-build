import { ArrowRight, Boxes, Check, Cloud, Code2, LifeBuoy, Palette, Search, Smartphone } from "lucide-react";

const services = [
  { name: "Web Development", icon: Code2, detail: "Business websites, landing pages and web applications." },
  { name: "Mobile App Development", icon: Smartphone, detail: "Mobile apps built around your customers and team." },
  { name: "UI/UX Design", icon: Palette, detail: "Clear user flows, interfaces and prototypes." },
  { name: "Cloud Solutions", icon: Cloud, detail: "Cloud setup, deployment and system integration." },
  { name: "SEO & Digital Marketing", icon: Search, detail: "Basic SEO and a clearer digital presence." },
  { name: "Maintenance & Support", icon: LifeBuoy, detail: "Updates, backups and small content changes." },
  { name: "Custom Software", icon: Boxes, detail: "Business systems, POS and custom workflows." },
];

export default function HomeServices() {
  return <section data-whatsapp-clearance id="services" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="eyebrow">What we do</p><h2 className="display-title mt-4">Digital tools made for your work.</h2><p className="section-copy mt-5 text-[#334155]">Websites, apps and custom software for the everyday needs of businesses in Ghana.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(({ name, icon: Icon, detail }) => <article key={name} className="service-card last:lg:col-start-2 rounded-2xl border border-[#D8E2EE] bg-white p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#EAF4FF] text-[#0B84FF]"><Icon size={21}/></span><h3 className="mt-5 text-xl font-extrabold">{name}</h3><p className="mt-2 text-sm leading-6 text-[#334155]">{detail}</p><a href="/services" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[#075EB5]">Learn more <ArrowRight size={16}/></a></article>)}</div><div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-[#D8E2EE] bg-white px-5 py-4 text-sm text-[#334155]"><Check size={18} className="text-[#0B84FF]"/><strong className="text-[#10233B]">Designed for Ghana:</strong> WhatsApp-first enquiries and mobile-friendly pages.</div></div></section>;
}
