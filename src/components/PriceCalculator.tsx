"use client";

import { useState } from "react";
import Link from "next/link";

const TYPES = [
  { id: "reel",       label: "Reel / Short",           desc: "Vidéo verticale courte" },
  { id: "youtube",    label: "YouTube long format",     desc: "Vidéo horizontale narrative" },
  { id: "pub",        label: "Publicité",               desc: "Spot commercial / promo" },
  { id: "aftermovie", label: "Aftermovie",              desc: "Événement / soirée" },
  { id: "corporate",  label: "Vidéo d'entreprise",      desc: "Présentation / brand content" },
];

const DURATIONS = [
  { id: "<1",   label: "Moins d'1 min" },
  { id: "1-3",  label: "1 à 3 min" },
  { id: "3-5",  label: "3 à 5 min" },
  { id: "5-10", label: "5 à 10 min" },
  { id: ">10",  label: "Plus de 10 min" },
];

const COMPLEXITIES = [
  { id: "simple",   label: "Simple",       desc: "Coupes rythmiques + musique",         coeff: 1.0 },
  { id: "mid",      label: "Intermédiaire",desc: "Titres animés, transitions soignées", coeff: 1.35 },
  { id: "advanced", label: "Avancé",       desc: "Motion design, effets, VFX",          coeff: 1.7 },
];

const DELAYS = [
  { id: "standard", label: "Standard",  desc: "7 à 14 jours",  coeff: 1.0 },
  { id: "urgent",   label: "Urgent",    desc: "3 à 5 jours",   coeff: 1.3 },
  { id: "express",  label: "Express",   desc: "24 à 48 heures", coeff: 1.6 },
];

const BASE: Record<string, Record<string, number>> = {
  reel:       { "<1":  30,  "1-3":  60, "3-5": 120, "5-10":  200, ">10":  300 },
  youtube:    { "<1": 150,  "1-3": 150, "3-5": 200, "5-10":  250, ">10":  400 },
  pub:        { "<1": 250,  "1-3": 500, "3-5": 900, "5-10": 1500, ">10": 2500 },
  aftermovie: { "<1":  80,  "1-3": 150, "3-5": 250, "5-10":  400, ">10":  600 },
  corporate:  { "<1": 200,  "1-3": 400, "3-5": 800, "5-10": 1400, ">10": 2500 },
};

function round10(n: number) {
  return Math.round(n / 10) * 10;
}

const STEPS = ["Type", "Durée", "Complexité", "Délai"];

export default function PriceCalculator() {
  const [step, setStep] = useState(0);
  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [complexity, setComplexity] = useState("");
  const [delay, setDelay] = useState("");

  const done = type && duration && complexity && delay;

  function getResult() {
    const base = BASE[type]?.[duration] ?? 0;
    const cc = COMPLEXITIES.find((c) => c.id === complexity)?.coeff ?? 1;
    const dc = DELAYS.find((d) => d.id === delay)?.coeff ?? 1;
    const price = base * cc * dc;
    return { low: round10(price * 0.85), high: round10(price * 1.2) };
  }

  function reset() {
    setStep(0);
    setType("");
    setDuration("");
    setComplexity("");
    setDelay("");
  }

  const canNext = [
    !!type,
    !!duration,
    !!complexity,
    !!delay,
  ][step];

  return (
    <div
      className="rounded-2xl p-8 md:p-10"
      style={{ backgroundColor: "#12121A", border: "1px solid #2A2A3A" }}
    >
      {/* Header */}
      <p
        className="text-xs tracking-widest uppercase mb-2"
        style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
      >
        // Calculateur de budget
      </p>
      <h2 className="text-2xl font-bold mb-1">Estimez votre projet</h2>
      <p className="text-sm mb-8" style={{ color: "#8886A0" }}>
        4 questions pour obtenir une fourchette de prix instantanée.
      </p>

      {/* Progress */}
      {!done && (
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className="flex items-center justify-center w-7 h-7 rounded-full text-xs font-semibold transition-all"
                style={{
                  fontFamily: "var(--font-geist-mono)",
                  background: i < step ? "linear-gradient(135deg, #7F77DD, #8B2FFF)" : i === step ? "rgba(127,119,221,0.2)" : "transparent",
                  border: i <= step ? "1px solid #7F77DD" : "1px solid #2A2A3A",
                  color: i <= step ? "#F0EFF8" : "#8886A0",
                }}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <span className="text-xs hidden sm:block" style={{ color: i === step ? "#F0EFF8" : "#8886A0" }}>
                {s}
              </span>
              {i < STEPS.length - 1 && (
                <div className="w-6 h-px mx-1" style={{ backgroundColor: i < step ? "#7F77DD" : "#2A2A3A" }} />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Step 0 — Type */}
      {!done && step === 0 && (
        <div>
          <p className="text-sm font-medium mb-4">Quel type de vidéo ?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TYPES.map((t) => (
              <button
                key={t.id}
                onClick={() => setType(t.id)}
                className="text-left p-4 rounded-xl transition-all duration-150"
                style={{
                  backgroundColor: type === t.id ? "rgba(127,119,221,0.12)" : "#0A0A0F",
                  border: type === t.id ? "1px solid #7F77DD" : "1px solid #2A2A3A",
                }}
              >
                <p className="text-sm font-medium" style={{ color: "#F0EFF8" }}>{t.label}</p>
                <p className="text-xs mt-0.5" style={{ color: "#8886A0" }}>{t.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 1 — Durée */}
      {!done && step === 1 && (
        <div>
          <p className="text-sm font-medium mb-4">Durée estimée de la vidéo finale ?</p>
          <div className="flex flex-wrap gap-3">
            {DURATIONS.map((d) => (
              <button
                key={d.id}
                onClick={() => setDuration(d.id)}
                className="px-5 py-3 rounded-xl text-sm transition-all duration-150"
                style={{
                  backgroundColor: duration === d.id ? "rgba(127,119,221,0.12)" : "#0A0A0F",
                  border: duration === d.id ? "1px solid #7F77DD" : "1px solid #2A2A3A",
                  color: duration === d.id ? "#F0EFF8" : "#8886A0",
                  fontFamily: "var(--font-geist-mono)",
                }}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2 — Complexité */}
      {!done && step === 2 && (
        <div>
          <p className="text-sm font-medium mb-4">Niveau de complexité souhaité ?</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {COMPLEXITIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setComplexity(c.id)}
                className="text-left p-4 rounded-xl transition-all duration-150"
                style={{
                  backgroundColor: complexity === c.id ? "rgba(127,119,221,0.12)" : "#0A0A0F",
                  border: complexity === c.id ? "1px solid #7F77DD" : "1px solid #2A2A3A",
                }}
              >
                <p className="text-sm font-medium" style={{ color: "#F0EFF8" }}>{c.label}</p>
                <p className="text-xs mt-0.5" style={{ color: "#8886A0" }}>{c.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3 — Délai */}
      {!done && step === 3 && (
        <div>
          <p className="text-sm font-medium mb-4">Quel est votre délai souhaité ?</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {DELAYS.map((d) => (
              <button
                key={d.id}
                onClick={() => setDelay(d.id)}
                className="text-left p-4 rounded-xl transition-all duration-150"
                style={{
                  backgroundColor: delay === d.id ? "rgba(127,119,221,0.12)" : "#0A0A0F",
                  border: delay === d.id ? "1px solid #7F77DD" : "1px solid #2A2A3A",
                }}
              >
                <p className="text-sm font-medium" style={{ color: "#F0EFF8" }}>{d.label}</p>
                <p className="text-xs mt-0.5" style={{ color: "#8886A0" }}>{d.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation buttons */}
      {!done && (
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setStep((s) => s - 1)}
            className="px-5 py-2.5 rounded-xl text-sm transition-all"
            style={{
              border: "1px solid #2A2A3A",
              color: step === 0 ? "#2A2A3A" : "#8886A0",
              cursor: step === 0 ? "default" : "pointer",
            }}
            disabled={step === 0}
          >
            ← Précédent
          </button>
          <button
            onClick={() => {
              if (step < 3) setStep((s) => s + 1);
            }}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-105"
            style={{
              background: canNext ? "linear-gradient(135deg, #7F77DD, #8B2FFF)" : "#1A1A26",
              color: canNext ? "#fff" : "#2A2A3A",
              cursor: canNext ? "pointer" : "default",
            }}
            disabled={!canNext}
          >
            {step === 3 ? "Voir l'estimation →" : "Suivant →"}
          </button>
        </div>
      )}

      {/* Result */}
      {done && (() => {
        const { low, high } = getResult();
        return (
          <div className="text-center">
            <div
              className="inline-block px-4 py-1.5 rounded-full text-xs mb-6"
              style={{ backgroundColor: "rgba(127,119,221,0.15)", color: "#7F77DD", fontFamily: "var(--font-geist-mono)" }}
            >
              Estimation calculée
            </div>

            <p className="text-sm mb-3" style={{ color: "#8886A0" }}>Budget estimé pour votre projet</p>
            <p
              className="text-5xl md:text-6xl font-bold mb-2"
              style={{
                background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {low}€ – {high}€
            </p>
            <p className="text-xs mt-3 mb-8" style={{ color: "#8886A0", fontFamily: "var(--font-geist-mono)" }}>
              * Devis personnalisé final après un appel de 30 min
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #7F77DD, #8B2FFF)" }}
              >
                Demander un devis précis
              </Link>
              <button
                onClick={reset}
                className="px-6 py-3 rounded-xl text-sm transition-all"
                style={{ border: "1px solid #2A2A3A", color: "#8886A0" }}
              >
                Recommencer
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
