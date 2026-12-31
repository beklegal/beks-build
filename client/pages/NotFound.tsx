import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return <div className="min-h-screen bg-[#F5F8FC] text-[#10233B]"><Header/><main className="grid min-h-[70vh] place-items-center px-5 pt-20"><div className="max-w-xl text-center"><p className="eyebrow">404 · Page not found</p><h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">This page isn’t here.</h1><p className="mt-4 text-[#5B6B7F]">The link may be outdated, or the address may have been entered incorrectly.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/" className="button-primary">Go home</Link><Link to="/services" className="button-secondary border-[#CBD8E6] bg-white text-[#10233B]">Explore services</Link><Link to="/contact" className="button-secondary border-[#CBD8E6] bg-white text-[#10233B]">Contact us</Link></div></div></main><Footer/></div>;
}
