"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

const steps = [
  {
    number: "01",
    title: "Brief & Découverte",
    duration: "Jour 1",
    description:
      "Un échange pour comprendre votre projet, votre audience et vos objectifs. Je pose les bonnes questions pour ne rien laisser au hasard : ton, durée, références, plateformes de diffusion.",
    details: ["Questionnaire de brief envoyé en amont", "Appel pour discuter du projet ou discussion par message possible", "Définition des livrables et du calendrier"],
    color: "#7F77DD",
  },
  {
    number: "02",
    title: "Assemblage & Montage",
    duration: "Jours 2–4",
    description:
      "C'est là que la magie opère. Je sélectionne les meilleures prises, construis la structure narrative, synchronise les sons et rythme le montage pour servir l'émotion voulue.",
    details: ["Tri et sélection des rushes", "Montage offline + online", "Intégration musique et effets sonores"],
    color: "#5B87DD",
  },
  {
    number: "03",
    title: "Post-prod & Finitions",
    duration: "Jours 4–5",
    description:
      "Color grading, sound design final, motion titles, sous-titres si besoin. Chaque détail compte. Je peaufine jusqu'à ce que la vidéo soit prête à être vue.",
    details: ["Color grading DaVinci / Lumetri", "Mixage et master audio", "Animations et motion design"],
    color: "#4A8FDD",
  },
  {
    number: "04",
    title: "Révisions & Livraison",
    duration: "Selon pack",
    description:
      "Je vous envoie un lien de prévisualisation privé. Vous donnez vos retours, j'applique les modifications et exporte le ou les fichiers finaux dans tous les formats dont vous avez besoin.",
    details: ["Envoi V1", "Retours client", "Envoi V2 (et suivantes si besoin)", "Export multi-format (MP4, MOV, vertical…)"],
    color: "#8B2FFF",
  },
];

export default function MethodPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
          >
            // Méthode
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Du brief à la{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              livraison.
            </span>
          </h1>
          <p className="text-lg max-w-xl mt-4" style={{ color: "#8886A0" }}>
            Un process transparent en 4 étapes, conçu pour que vous sachiez exactement où en est
            votre projet à tout moment.
          </p>
          <p
            className="text-xs mt-4 max-w-xl"
            style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}
          >
            * Les délais indiqués sont donnés à titre indicatif et varient selon le type de projet et le pack choisi — un reel sera livré bien plus rapidement.
          </p>
        </ScrollReveal>

        {/* Steps */}
        <div className="mt-20 relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-8 bottom-8 w-px hidden md:block"
            style={{ background: "linear-gradient(to bottom, #7F77DD, #8B2FFF, transparent)" }}
          />

          <div className="space-y-6">
            {steps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 0.1}>
                <div className="md:pl-16 relative">
                  {/* Dot */}
                  <div
                    className="hidden md:flex absolute left-0 top-8 w-12 h-12 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "#0A0A0F",
                      border: `2px solid ${step.color}`,
                      zIndex: 1,
                    }}
                  >
                    <span
                      className="text-xs font-bold"
                      style={{ fontFamily: "var(--font-geist-mono)", color: step.color }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <motion.div
                    className="p-8 rounded-2xl transition-all duration-300 hover:border-opacity-60"
                    style={{ backgroundColor: "#12121A", border: "1px solid #2A2A3A" }}
                    whileHover={{
                      borderColor: `${step.color}40`,
                      backgroundColor: "rgba(18,18,26,0.9)",
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
                      <span
                        className="text-xs mr-4 md:hidden"
                        style={{ fontFamily: "var(--font-geist-mono)", color: step.color }}
                      >
                        {step.number}
                      </span>
                      <h2 className="text-xl font-bold">{step.title}</h2>
                      <span
                        className="text-xs px-3 py-1 rounded-full sm:ml-auto"
                        style={{
                          fontFamily: "var(--font-geist-mono)",
                          backgroundColor: `${step.color}18`,
                          color: step.color,
                          border: `1px solid ${step.color}30`,
                        }}
                      >
                        {step.duration}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed mb-6" style={{ color: "#8886A0" }}>
                      {step.description}
                    </p>

                    <ul className="space-y-2">
                      {step.details.map((d) => (
                        <li key={d} className="flex items-center gap-3 text-sm">
                          <span
                            className="w-1 h-1 rounded-full shrink-0"
                            style={{ backgroundColor: step.color }}
                          />
                          <span style={{ color: "#F0EFF8" }}>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* CTA */}
        <ScrollReveal>
          <div
            className="mt-16 p-10 rounded-2xl text-center"
            style={{
              background: "linear-gradient(135deg, rgba(127,119,221,0.1) 0%, rgba(55,138,221,0.06) 100%)",
              border: "1px solid rgba(127,119,221,0.25)",
            }}
          >
            <p className="text-2xl font-bold mb-3">Prêt à démarrer&nbsp;?</p>
            <p className="text-sm mb-8" style={{ color: "#8886A0" }}>
              Remplissez le formulaire de devis. Je vous réponds sous 24h avec un plan d'action.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-white transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #7F77DD, #8B2FFF)" }}
            >
              Lancer mon projet
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
