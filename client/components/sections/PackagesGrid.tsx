import { ArrowRight, Check, MessageCircle } from "lucide-react";

const packages = [
  { name: "Starter Website", description: "A focused one-page website for your business.", features: ["One-page website", "WhatsApp button and contact form", "Google Maps", "Basic SEO", "Mobile-friendly layout"], action: "Get a quote on WhatsApp" },
  { name: "Business Website", description: "A multi-page website to present your services and work.", features: ["Multi-page website", "Services and gallery", "WhatsApp booking or enquiry form", "Google Business setup guidance", "Basic SEO and mobile-friendly layout"], action: "Get a quote on WhatsApp", popular: true },
  { name: "Care Plan", description: "Ongoing help looking after your website.", features: ["Updates and backups", "Small content changes", "Priority support"], action: "Ask about the Care Plan" },
  { name: "Custom Software & Apps", description: "Software shaped around the way your organisation works.", features: ["Business systems and POS", "Church, school or hotel systems", "Mobile apps", "Project scope discussed with you"], action: "Let's talk" },
];

const quoteMessage = (name: string) => name === "Custom Software & Apps"
  ? "Hello BEKs Build, I would like to discuss a custom software or app project."
  : name === "Care Plan"
    ? "Hello BEKs Build, I would like to ask about the Care Plan."
    : `Hello BEKs Build, I would like a quote for the ${name} package.`;

export default function PackagesGrid() {
  return <section data-whatsapp-clearance id="packages" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-24"><div className="mx-auto max-w-7xl"><p className="eyebrow">Packages</p><h2 className="display-title mt-4">A clear place to start.</h2><p className="section-copy mt-4 text-[#334155]">Choose the scope that sounds closest. We will discuss the details with you.</p><div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{packages.map((item) => <article key={item.name} className={`relative flex flex-col rounded-2xl border p-6 ${item.popular ? "border-[#0B84FF] bg-[#F3F8FF] shadow-[0_18px_45px_rgba(11,132,255,.12)]" : "border-[#E2EAF3] bg-[#F8FAFD]"}`}>{item.popular && <span className="absolute right-4 top-4 rounded-full bg-[#075EB5] px-3 py-1 text-[11px] font-extrabold text-white">Most popular</span>}<h3 className={`text-lg font-extrabold text-[#10233B] ${item.popular ? "pr-24" : ""}`}>{item.name}</h3><p className="mt-3 min-h-12 text-sm leading-6 text-[#334155]">{item.description}</p><ul className="mt-5 flex-1 space-y-3">{item.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-sm leading-5 text-[#27384D]"><Check size={16} className="mt-0.5 shrink-0 text-[#0B84FF]" />{feature}</li>)}</ul><a href={`https://wa.me/233544188950?text=${encodeURIComponent(quoteMessage(item.name))}`} target="_blank" rel="noreferrer" className={`mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-center text-sm font-extrabold ${item.popular ? "bg-[#FF7A1A] text-[#07182E] hover:bg-[#ed6910]" : "border border-[#CBD8E6] bg-white text-[#10233B] hover:border-[#0B84FF]"}`}>{item.action}<MessageCircle size={16} /></a></article>)}</div><div className="mt-8 rounded-2xl border border-[#E2EAF3] bg-[#F5F8FC] p-5 text-sm leading-6 text-[#27384D] sm:p-6"><p>Every project is different, so we quote based on your exact needs. Message us on WhatsApp for a clear quote, with no obligation.</p><p className="mt-2">Your domain and hosting are registered in your own name.</p></div></div></section>;
}
