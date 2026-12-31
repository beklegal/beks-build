import { lazy, Suspense } from "react";
import { DedicatedPage } from "./DedicatedPage";

const PackagesGrid = lazy(() => import("@/components/sections/PackagesGrid"));

export default function Packages() {
  return <DedicatedPage eyebrow="Packages" title="Website and software packages." description="Explore website, maintenance and custom software scopes from BEKs Build in Ghana. Every quote is based on the pages and features your project needs."><Suspense fallback={<section className="px-5 py-12 text-center text-[#334155]" role="status">Loading packages...</section>}><PackagesGrid /></Suspense></DedicatedPage>;
}
