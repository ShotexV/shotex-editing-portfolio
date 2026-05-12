"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import PriceCalculator from "@/components/PriceCalculator";

const packs = [
  {
    name: "Pack Reels",
    price: "150",
    tagline: "4 reels montés, prêts à publier.",
    highlight: false,
    features: [
      "4 reels / shorts inclus",
      "Format vertical 9:16",
      "Étalonnage colorimétrique",
      "Sound design & musique",
      "Export optimisé (Instagram, TikTok, Shorts)",
      "2 révisions par vidéo",
    ],
    excluded: [],
  },
  {
    name: "Vidéo Longue",
    price: "250",
    tagline: "Une vidéo longue format soignée.",
    highlight: true,
    features: [
      "Montage long format (jusqu'à 15 min)",
      "Color grading cinématique",
      "Sound design & mixage audio",
      "Titres & transitions animés",
      "3 révisions incluses",
      "Livraison sous 7 jours ouvrés",
      "Export tous formats",
    ],
    excluded: [],
  },
  {
    name: "Sur mesure",
    price: "Sur devis",
    tagline: "Projets longs, documentaires, campagnes.",
    highlight: false,
    features: [
      "Durée illimitée",
      "Révisions illimitées",
      "Color grading DaVinci avancé",
      "Sound design complet",
      "Motion design personnalisé",
      "Direction artistique incluse",
      "Suivi de projet dédié",
      "Livraison adaptée au projet",
    ],
    excluded: [],
  },
];


export default function ServicesPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
          >
            // Services
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Des formules claires,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              sans surprises.
            </span>
          </h1>
          <p className="text-lg max-w-xl mt-4" style={{ color: "#8886A0" }}>
            Trois packs pensés pour couvrir tous les besoins. Vous savez exactement ce que vous
            obtenez avant de commencer.
          </p>
        </ScrollReveal>

        {/* Packs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {packs.map((pack, i) => (
            <ScrollReveal key={pack.name} delay={i * 0.1}>
              <div
                className="relative flex flex-col h-full rounded-2xl p-8 transition-all duration-300"
                style={{
                  backgroundColor: pack.highlight ? "rgba(127,119,221,0.08)" : "#12121A",
                  border: pack.highlight
                    ? "1px solid rgba(127,119,221,0.5)"
                    : "1px solid #2A2A3A",
                  boxShadow: pack.highlight ? "0 0 40px rgba(127,119,221,0.12)" : "none",
                }}
              >
                {pack.highlight && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-white"
                    style={{
                      background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
                      fontFamily: "var(--font-geist-mono)",
                    }}
                  >
                    Recommandé
                  </div>
                )}

                <div className="mb-8">
                  <p
                    className="text-xs tracking-widest uppercase mb-2"
                    style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}
                  >
                    {pack.name}
                  </p>
                  <div className="flex items-end gap-1 mb-3">
                    {pack.price === "Sur devis" ? (
                      <span className="text-3xl font-bold">{pack.price}</span>
                    ) : (
                      <>
                        <span className="text-4xl font-bold">{pack.price}€</span>
                        <span className="text-sm mb-1.5" style={{ color: "#8886A0" }}>/projet</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm" style={{ color: "#8886A0" }}>
                    {pack.tagline}
                  </p>
                </div>

                <ul className="flex-1 space-y-3 mb-8">
                  {pack.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="mt-0.5 shrink-0"
                      >
                        <path
                          d="M3 8l3.5 3.5L13 5"
                          stroke="#7F77DD"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span style={{ color: "#F0EFF8" }}>{f}</span>
                    </li>
                  ))}
                  {pack.excluded.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="mt-0.5 shrink-0"
                      >
                        <path
                          d="M4 4l8 8M12 4l-8 8"
                          stroke="#2A2A3A"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span style={{ color: "#2A2A3A" }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="w-full text-center py-3 px-6 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105"
                  style={
                    pack.highlight
                      ? { background: "linear-gradient(135deg, #7F77DD, #8B2FFF)", color: "#fff" }
                      : { border: "1px solid #2A2A3A", color: "#F0EFF8", backgroundColor: "transparent" }
                  }
                >
                  {pack.price === "Sur devis" ? "Discutons-en" : "Choisir ce pack"}
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Calculator */}
        <div className="mt-20" id="calculateur">
          <PriceCalculator />
        </div>

        {/* FAQ prompt */}
        <ScrollReveal>
          <div
            className="mt-16 p-8 rounded-2xl text-center"
            style={{ backgroundColor: "#12121A", border: "1px solid #2A2A3A" }}
          >
            <p className="text-lg font-semibold mb-2">Un besoin spécifique&nbsp;?</p>
            <p className="text-sm mb-6" style={{ color: "#8886A0" }}>
              Chaque projet est unique. Contactez-moi pour une proposition personnalisée.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #7F77DD, #8B2FFF)" }}
            >
              Obtenir un devis sur mesure
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
