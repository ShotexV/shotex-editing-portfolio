import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="border-t mt-24"
      style={{ borderColor: "#2A2A3A", backgroundColor: "#12121A" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/videos/logo.png" alt="Shotex Editing" style={{ height: "150px" }} className="w-auto mb-3" />
            <p className="text-sm leading-relaxed" style={{ color: "#8886A0" }}>
              Monteur vidéo freelance. Je transforme vos rushs en histoires visuelles mémorables.
            </p>
          </div>

          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}
            >
              Navigation
            </p>
            <ul className="flex flex-col gap-2">
              {[
                { href: "/about", label: "À propos" },
                { href: "/services", label: "Services" },
                { href: "/works", label: "Travaux" },
                { href: "/method", label: "Méthode" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-[#7F77DD]"
                    style={{ color: "#8886A0" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}
            >
              Contact
            </p>
            <a
              href="mailto:anthoreboul@gmail.com"
              className="text-sm transition-colors hover:text-[#7F77DD]"
              style={{ color: "#8886A0" }}
            >
              anthoreboul@gmail.com
            </a>
            <div className="flex gap-3 mt-4">
              <a
                href="https://www.instagram.com/shotex.editing/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all hover:border-[#7F77DD]"
                style={{
                  fontFamily: "var(--font-geist-mono)",
                  color: "#8886A0",
                  border: "1px solid #2A2A3A",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="#8886A0" strokeWidth="1.5"/>
                  <circle cx="12" cy="12" r="4" stroke="#8886A0" strokeWidth="1.5"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="#8886A0"/>
                </svg>
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 mt-10 pt-8 border-t text-xs"
          style={{ borderColor: "#2A2A3A", color: "#8886A0" }}
        >
          <p style={{ fontFamily: "var(--font-geist-mono)" }}>
            © {new Date().getFullYear()} Shotex Editing — Monteur Vidéo Freelance
          </p>
          <p style={{ fontFamily: "var(--font-geist-mono)" }}>Paris, France</p>
        </div>
      </div>
    </footer>
  );
}
