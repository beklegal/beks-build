import "./global.css";

import { lazy, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { MessageCircle } from "lucide-react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster as Sonner } from "@/components/ui/sonner";
import Index from "./pages/Index";
import Packages from "./pages/Packages";

const Portfolio = lazy(() => import("./pages/Portfolio"));
const Services = lazy(() => import("./pages/Services"));
const WhyUs = lazy(() => import("./pages/WhyUs"));
const Process = lazy(() => import("./pages/Process"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": { title: "BEKs Build | Websites, Apps & Business Systems in Ghana", description: "Websites, mobile apps and custom software for businesses in Ghana. WhatsApp-first, mobile-friendly digital solutions from BEKs Build." },
  "/services": { title: "Services | BEKs Build Ghana", description: "Web development, mobile apps, UI/UX design, cloud solutions, SEO, support and custom software from BEKs Build." },
  "/portfolio": { title: "Products & Concepts | BEKs Build Ghana", description: "Explore BEKTIX and DivineDesk, plus concept work clearly labelled by BEKs Build." },
  "/why-us": { title: "Why BEKs Build | Digital Solutions in Ghana", description: "A collaborative local team for websites, apps and business software in Ghana." },
  "/process": { title: "Our Process | BEKs Build Ghana", description: "Discover, design, build and launch your next digital project with BEKs Build." },
  "/packages": { title: "Packages | BEKs Build Ghana", description: "Explore website, care and custom software packages. Contact BEKs Build for a project-specific quote." },
  "/contact": { title: "Contact BEKs Build | Start a Project", description: "Start a project with BEKs Build. Contact us on WhatsApp, phone or email." },
};

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const meta = pageMeta[pathname] || { title: "Page not found | BEKs Build", description: "The page you are looking for could not be found. Explore BEKs Build services or contact us." };
    document.title = meta.title;
    const setMeta = (selector: string, attr: string, key: string, value: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(selector);
      if (!tag) { tag = document.createElement("meta"); tag.setAttribute(attr, key); document.head.appendChild(tag); }
      tag.content = value;
    };
    setMeta('meta[name="description"]', "name", "description", meta.description);
    setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    setMeta('meta[property="og:url"]', "property", "og:url", `${window.location.origin}${pathname}`);
    setMeta('meta[property="og:image"]', "property", "og:image", `${window.location.origin}/logo.jpeg`);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", meta.title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", meta.description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", `${window.location.origin}/logo.jpeg`);
  }, [pathname]);
  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }), 80);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [hash, pathname]);
  return null;
}

function RouteLoading() {
  return <div className="grid min-h-screen place-items-center bg-[#07182E] px-5 text-center text-white" role="status"><div><span className="grid h-12 w-12 place-items-center rounded-xl bg-[#FF7A1A] text-xl font-black text-[#07182E]">B</span><p className="mt-4 font-bold">Loading BEKs Build...</p></div></div>;
}

function FloatingWhatsApp() {
  const [covered, setCovered] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    const update = () => {
      const button = { left: window.innerWidth - 80, right: window.innerWidth - 16, top: window.innerHeight - 88, bottom: window.innerHeight - 16 };
      const isCovered = [...document.querySelectorAll<HTMLElement>("[data-whatsapp-clearance]")].some((target) => {
        const rect = target.getBoundingClientRect();
        return rect.left < button.right && rect.right > button.left && rect.top < button.bottom && rect.bottom > button.top;
      });
      setCovered(isCovered);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const mutationObserver = new MutationObserver(update);
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mutationObserver.disconnect();
    };
  }, [pathname]);
  if (covered) return null;
  return <a href="https://wa.me/233544188950?text=Hello%20BEKs%20Build%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" aria-label="Chat with BEKs Build on WhatsApp" className="fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-[#052b16] shadow-[0_8px_28px_rgba(0,0,0,.22)] transition hover:scale-105 sm:right-6"><MessageCircle size={25} /></a>;
}

const App = () => (
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <RouteEffects />
        <Suspense fallback={<RouteLoading />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/why-us" element={<WhyUs />} />
            <Route path="/process" element={<Process />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/pricing" element={<Navigate to="/packages" replace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <FloatingWhatsApp />
      </BrowserRouter>
    </TooltipProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
