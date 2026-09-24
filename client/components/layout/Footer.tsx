import { Mail, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Why Us", href: "/why-us" },
    { label: "Process", href: "/process" },
  ];

  return (
    <footer className="relative bg-gradient-to-t from-slate-950 to-slate-900 text-white border-t border-neon-blue/20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-blue rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-cyan rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-4 group">
                <div className="relative w-10 h-10">
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-cyan rounded-lg opacity-0 group-hover:opacity-100 blur transition-opacity"></div>
                  <div className="relative w-10 h-10 bg-gradient-to-br from-neon-blue/80 to-neon-cyan/80 rounded-lg flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                    <span className="text-white font-bold text-lg">B</span>
                  </div>
                </div>
                <span className="font-bold text-xl group-hover:text-neon-cyan transition-colors duration-300">
                  BEKs Build
                </span>
              </div>
              <p className="text-slate-400 mb-6 leading-relaxed">
                Ghana-based technology partner for businesses that need thoughtful digital products and dependable systems.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="mailto:b.e.koranteng@gmail.com" className="inline-flex items-center gap-2 rounded-lg border border-slate-700/50 bg-slate-800/50 px-3 py-2 text-sm text-slate-300 transition-all hover:border-neon-cyan/50 hover:text-neon-cyan">
                  <Mail className="h-4 w-4" /> Email us
                </a>
                <a href="https://wa.me/233544188950" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-700/50 bg-slate-800/50 px-3 py-2 text-sm text-slate-300 transition-all hover:border-neon-cyan/50 hover:text-neon-cyan">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-6 text-neon-cyan">Quick Links</h3>
              <ul className="space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                        to={link.href}
                        className="text-slate-400 hover:text-neon-cyan transition-colors duration-300 relative group"
                      >
                        {link.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-cyan group-hover:w-full transition-all duration-300"></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-lg mb-6 text-neon-blue">Services</h3>
              <ul className="space-y-3 text-slate-400">
                <li className="hover:text-neon-blue transition-colors duration-300 cursor-pointer relative group">
                  Web Development
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue group-hover:w-full transition-all duration-300"></span>
                </li>
                <li className="hover:text-neon-blue transition-colors duration-300 cursor-pointer relative group">
                  Mobile Apps
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue group-hover:w-full transition-all duration-300"></span>
                </li>
                <li className="hover:text-neon-blue transition-colors duration-300 cursor-pointer relative group">
                  UI/UX Design
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue group-hover:w-full transition-all duration-300"></span>
                </li>
                <li className="hover:text-neon-blue transition-colors duration-300 cursor-pointer relative group">
                  Cloud Solutions
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue group-hover:w-full transition-all duration-300"></span>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-lg mb-6 text-neon-purple">Contact</h3>
              <ul className="space-y-3 text-slate-400">
                <li>
                  <a
                    href="mailto:b.e.koranteng@gmail.com"
                    className="hover:text-neon-purple transition-colors duration-300 relative group"
                  >
                    b.e.koranteng@gmail.com
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-purple group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+233544188950"
                    className="hover:text-neon-purple transition-colors duration-300 relative group"
                  >
                    +233 544 188 950
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-purple group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>
                <li className="text-slate-400">Ghana</li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-700/50 pt-8 flex items-center justify-center">
            <p className="text-slate-500">
              &copy; {currentYear} BEKs Build. All rights reserved.
            </p>
          </div>
        </div>

        {/* Footer accent line */}
        <div className="h-px bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent"></div>
      </div>
    </footer>
  );
}
