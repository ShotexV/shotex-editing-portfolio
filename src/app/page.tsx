"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import VideoCard from "@/components/VideoCard";
import ScrollReveal from "@/components/ScrollReveal";

const featuredProjects = [
  {
    id: 1,
    title: "Reel",
    category: "Reel",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611218/gbzfinalss_uev9mv.mp4",
    posterSrc: "/videos/miniature-reel.png",
    tags: ["Montage rythmique", "Animation"],
  },
  {
    id: 2,
    title: "Pub",
    category: "Reel",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611215/reelpub_gouwaj.mp4",
    posterSrc: "/videos/reelpub.png",
    tags: ["Publicité", "Animation 3D"],
  },
  {
    id: 3,
    title: "Minuty",
    category: "Reel",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611216/minuty_u5frpa.mp4",
    posterSrc: "/videos/minuty.png",
    tags: ["Montage narratif", "Motion Design"],
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero compact */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 40%, rgba(127,119,221,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 50%, rgba(139,47,255,0.06) 0%, transparent 60%)",
          }}
        />
        <div className="max-w-6xl mx-auto px-6">
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-5"
              style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
            >
              // Monteur Vidéo Freelance
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
              Je transforme{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #7F77DD 0%, #8B2FFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                vos rushs
              </span>
              <br />
              en récits visuels.
            </h1>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <p className="text-base md:text-lg max-w-md leading-relaxed" style={{ color: "#8886A0" }}>
                Du brief à la livraison — pour marques, créateurs et entreprises.
              </p>
              <div className="flex gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #7F77DD, #8B2FFF)" }}
                >
                  Devis gratuit
                </Link>
                <Link
                  href="/works"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
                  style={{ border: "1px solid #2A2A3A", color: "#8886A0", backgroundColor: "rgba(18,18,26,0.6)" }}
                >
                  Tout voir
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Works — visible dès l'ouverture */}
      <section className="max-w-6xl mx-auto px-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <p
            className="text-xs tracking-widest uppercase"
            style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
          >
            // Sélection
          </p>
          <Link
            href="/works"
            className="inline-flex items-center gap-2 text-xs transition-colors hover:text-[#7F77DD]"
            style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}
          >
            Voir tout
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {featuredProjects.map((project) => (
            <VideoCard key={project.id} project={project} portrait hideBadge />
          ))}
        </div>
      </section>

      {/* Encart calculateur */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div
          className="relative rounded-2xl p-8 md:p-10 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: "linear-gradient(135deg, rgba(127,119,221,0.12) 0%, rgba(139,47,255,0.08) 100%)",
            border: "1px solid rgba(127,119,221,0.25)",
          }}
        >
          <div>
            <p
              className="text-xs tracking-widest uppercase mb-3"
              style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
            >
              // Calculateur de budget
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Combien coûte votre projet ?
            </h2>
            <p className="text-sm" style={{ color: "#8886A0" }}>
              4 questions pour obtenir une estimation instantanée.
            </p>
          </div>
          <Link
            href="/services#calculateur"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:scale-105"
            style={{ background: "linear-gradient(135deg, #7F77DD, #8B2FFF)", whiteSpace: "nowrap" }}
          >
            Estimer mon budget →
          </Link>
        </div>
      </section>

      {/* CTA Band */}
      <section className="relative overflow-hidden mt-16">
        <div
          className="py-20 px-6"
          style={{
            background: "linear-gradient(135deg, rgba(127,119,221,0.12) 0%, rgba(139,47,255,0.08) 100%)",
            borderTop: "1px solid rgba(127,119,221,0.2)",
            borderBottom: "1px solid rgba(139,47,255,0.15)",
          }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Un projet en tête&nbsp;?</h2>
              <p className="text-lg mb-10" style={{ color: "#8886A0" }}>
                Parlez-moi de votre vision. Je vous réponds sous 24h avec une proposition adaptée à
                vos objectifs et votre budget.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-10 py-4 rounded-xl font-semibold text-white transition-all duration-200 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
                  boxShadow: "0 0 40px rgba(127,119,221,0.3)",
                }}
              >
                Démarrer un projet
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
