import Link from "next/link";
import { Camera, X, Play } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#6EC5E3] rounded-sm flex items-center justify-center">
                <span className="text-black font-black text-xs">SK</span>
              </div>
              <span className="text-white font-light text-sm tracking-widest uppercase">
                <strong className="font-black">sneakky</strong>klean
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Premium sneaker cleaning services for serious collectors. Luxury
              care for your most prized kicks.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="text-white/40 hover:text-[#6EC5E3] transition-colors"
              >
                <Camera size={18} />
              </a>
              <a
                href="#"
                className="text-white/40 hover:text-[#6EC5E3] transition-colors"
              >
                <X size={18} />
              </a>
              <a
                href="#"
                className="text-white/40 hover:text-[#6EC5E3] transition-colors"
              >
                <Play size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">
              Services
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                "Basic Klean",
                "Deep Klean",
                "Restoration",
                "Klean Club",
                "Mail-In Service",
              ].map((s) => (
                <li key={s}>
                  <Link
                    href="#"
                    className="text-white/50 text-sm hover:text-white transition-colors"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-4">
              Locations
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { label: "Miami", href: "/locations/miami" },
                { label: "New York", href: "/locations/new-york" },
                { label: "Saskatoon", href: "/locations/saskatoon" },
                { label: "All Locations", href: "/locations" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-white/50 text-sm hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © 2025 sneakkyklean. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-white/30 text-xs hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="text-white/30 text-xs hover:text-white transition-colors"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="text-white/30 text-xs hover:text-white transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
