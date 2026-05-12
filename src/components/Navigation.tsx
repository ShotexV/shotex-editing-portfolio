"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/works", label: "Travaux" },
  { href: "/method", label: "Méthode" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 0.3s",
          background: scrolled ? "rgba(10,10,15,0.97)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(42,42,58,0.6)" : "none",
        }}
      >
        <nav
          style={{
            maxWidth: "72rem",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "4rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            href="/"
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#7F77DD",
              textDecoration: "none",
            }}
          >
            SHOTEX<span style={{ color: "#8B2FFF" }}>.</span>EDITING
          </Link>

          {/* Desktop nav */}
          <ul
            style={{
              alignItems: "center",
              gap: "2rem",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
            className="hidden md:flex"
          >
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  style={{
                    fontSize: "0.875rem",
                    color: pathname === link.href ? "#7F77DD" : "#8886A0",
                    textDecoration: "none",
                    transition: "color 0.2s",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="hidden md:inline-flex"
            style={{
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.5rem 1rem",
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: 500,
              background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
              color: "#fff",
              textDecoration: "none",
            }}
          >
            Devis gratuit
          </Link>

          {/* Burger button */}
          <button
            onPointerDown={(e) => { e.preventDefault(); setMenuOpen((v) => !v); }}
            type="button"
            aria-label="Menu"
            className="md:hidden flex flex-col justify-center"
            style={{
              gap: "6px",
              padding: "12px",
              marginRight: "-4px",
              background: "none",
              border: "none",
              cursor: "pointer",
              touchAction: "manipulation",
              zIndex: 10001,
              position: "relative",
            }}
          >
            <span style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#F0EFF8",
              transformOrigin: "center",
              transition: "transform 0.3s",
              transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none",
            }} />
            <span style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#F0EFF8",
              transition: "opacity 0.3s",
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#F0EFF8",
              transformOrigin: "center",
              transition: "transform 0.3s",
              transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none",
            }} />
          </button>
        </nav>
      </header>

      {/* Overlay mobile */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 10000,
            background: "#0A0A0F",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.75rem",
            overflowY: "auto",
            padding: "5rem 1.5rem 2rem",
          }}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: "1.25rem",
                fontWeight: 600,
                color: pathname === link.href ? "#7F77DD" : "#F0EFF8",
                textDecoration: "none",
                padding: "0.6rem 1.5rem",
                width: "100%",
                textAlign: "center",
                touchAction: "manipulation",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            style={{
              marginTop: "0.75rem",
              padding: "0.75rem 2rem",
              borderRadius: "0.75rem",
              fontSize: "1rem",
              fontWeight: 600,
              background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
              color: "#fff",
              textDecoration: "none",
              touchAction: "manipulation",
            }}
          >
            Devis gratuit
          </Link>
        </div>
      )}
    </>
  );
}
