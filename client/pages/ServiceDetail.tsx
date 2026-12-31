import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { DedicatedPage } from "./DedicatedPage";
import { getService, services } from "@/data/services";

export default function ServiceDetail() {
  const { serviceSlug } = useParams();
  const service = getService(serviceSlug);
  if (!service) return <Navigate to="/services" replace />;

  const whatsapp = `https://wa.me/233544188950?text=${encodeURIComponent(`Hello BEKs Build, I would like to ask about ${service.name}.`)}`;
  return <DedicatedPage eyebrow="Our services" title={service.title} description={service.description}>
    <section className="bg-[#F5F8FC] px-5 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_.8fr]">
        <article className="rounded-3xl border border-[#D8E2EE] bg-white p-6 sm:p-9">
          <p className="eyebrow">What this service can include</p>
          <h2 className="display-title mt-3 text-2xl sm:text-3xl">A scope shaped around your needs.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#334155]">The exact features depend on your project. We’ll discuss what you need and agree on the scope before work begins.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">{service.scope.map((item) => <li key={item} className="flex items-start gap-3 rounded-xl bg-[#F5F8FC] p-4 text-sm font-semibold leading-6 text-[#27384D]"><Check size={18} className="mt-0.5 shrink-0 text-[#075EB5]" />{item}</li>)}</ul>
          <div className="mt-7 rounded-2xl border-l-4 border-[#0B84FF] bg-[#F3F8FF] p-5"><h3 className="font-extrabold text-[#10233B]">What you can expect</h3><p className="mt-2 text-sm leading-6 text-[#334155]">{service.outcome}</p></div>
        </article>
        <aside className="rounded-3xl bg-[#0D2B4D] p-6 text-white sm:p-8">
          <p className="eyebrow text-[#19C2E6]">How we approach it</p>
          <h2 className="mt-3 text-2xl font-extrabold">Clear steps, agreed together.</h2>
          <ol className="mt-6 space-y-4">{service.process.map((step, index) => <li key={step} className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-bold text-[#19C2E6]">{String(index + 1).padStart(2, "0")}</span><span className="pt-1 text-sm leading-6 text-slate-100">{step}</span></li>)}</ol>
          <div data-whatsapp-clearance className="mt-8 flex flex-col gap-3">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-extrabold text-[#052b16]"><MessageCircle size={18} /> Ask about {service.name}</a>
            <Link to={`/contact?service=${service.slug}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-bold text-white hover:bg-white/5">Send a project enquiry <ArrowRight size={17} /></Link>
          </div>
        </aside>
      </div>
    </section>
    <section className="px-5 py-14 sm:px-8 sm:py-20"><div className="mx-auto max-w-7xl"><h2 className="display-title text-2xl sm:text-3xl">Explore another service</h2><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.filter((item) => item.slug !== service.slug).map((item) => <Link key={item.slug} to={`/services/${item.slug}`} className="flex min-h-14 items-center justify-between rounded-xl border border-[#D8E2EE] bg-white px-4 font-bold text-[#10233B] hover:border-[#0B84FF]">{item.name}<ArrowRight size={17} className="text-[#075EB5]" /></Link>)}</div></div></section>
  </DedicatedPage>;
}
