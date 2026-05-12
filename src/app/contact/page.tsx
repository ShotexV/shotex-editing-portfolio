"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";

type FormState = "idle" | "loading" | "success" | "error";

const projectTypes = [
  "Publicité / Spot",
  "Documentaire",
  "Brand Content",
  "Social Media (Reels, TikTok)",
  "Événementiel / Aftermovie",
  "Autre",
];

const budgets = ["< 50€", "50–100€", "100–200€", "200–500€", "> 500€"];

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    scope: "",
    deadline: "",
    budget: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setFormState("success");
        setForm({ name: "", email: "", projectType: "", scope: "", deadline: "", budget: "", message: "" });
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  const inputClass = `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 bg-[#12121A] border border-[#2A2A3A] text-[#F0EFF8] placeholder-[#8886A0] focus:border-[#7F77DD] focus:ring-1 focus:ring-[#7F77DD]/30`;

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
          >
            // Contact
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Parlons de{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              votre projet.
            </span>
          </h1>
          <p className="text-lg max-w-xl mt-4" style={{ color: "#8886A0" }}>
            Remplissez ce formulaire et je vous envoie une proposition personnalisée sous 24h.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mt-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                    style={{ background: "linear-gradient(135deg, #7F77DD, #8B2FFF)" }}
                  >
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M6 14l5.5 5.5L22 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold mb-3">Message envoyé !</h2>
                  <p style={{ color: "#8886A0" }}>Je vous réponds dans les 24h.</p>
                </motion.div>
              ) : (
                <form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs mb-2" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                        Nom / Société
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Jean Dupont"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-2" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                        Email
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="vous@email.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs mb-2" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                      Type de projet
                    </label>
                    <select
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    >
                      <option value="">Sélectionner…</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs mb-2" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                      Périmètre du projet
                    </label>
                    <input
                      name="scope"
                      value={form.scope}
                      onChange={handleChange}
                      placeholder="Durée, nombre de vidéos, éléments fournis…"
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs mb-2" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                        Deadline souhaitée
                      </label>
                      <input
                        name="deadline"
                        type="date"
                        value={form.deadline}
                        onChange={handleChange}
                        className={inputClass}
                        style={{ colorScheme: "dark" }}
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-2" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                        Budget approximatif
                      </label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Sélectionner…</option>
                        {budgets.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs mb-2" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                      Informations complémentaires
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Références, contexte, contraintes particulières…"
                      className={inputClass}
                      style={{ resize: "none" }}
                    />
                  </div>

                  {formState === "error" && (
                    <p className="text-sm" style={{ color: "#e06c75" }}>
                      Une erreur est survenue. Veuillez réessayer ou m'écrire directement par email.
                    </p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={formState === "loading"}
                    className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg, #7F77DD, #8B2FFF)" }}
                    whileHover={{ scale: formState !== "loading" ? 1.02 : 1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {formState === "loading" ? (
                      <span className="flex items-center justify-center gap-3">
                        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
                          <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        Envoi en cours…
                      </span>
                    ) : (
                      "Envoyer ma demande de devis"
                    )}
                  </motion.button>
                </form>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#7F77DD" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M22 6l-10 7L2 6" stroke="#7F77DD" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                label: "Email direct",
                value: "anthoreboul@gmail.com",
                href: "mailto:anthoreboul@gmail.com",
              },
            ].map((item) => (
              <ScrollReveal key={item.label} direction="right">
                <a
                  href={item.href}
                  className="flex items-center gap-4 p-5 rounded-xl transition-all hover:border-[#7F77DD]/50"
                  style={{ backgroundColor: "#12121A", border: "1px solid #2A2A3A" }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(127,119,221,0.1)" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs mb-1" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                      {item.label}
                    </p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                </a>
              </ScrollReveal>
            ))}

            <ScrollReveal direction="right" delay={0.1}>
              <div
                className="p-5 rounded-xl"
                style={{ backgroundColor: "#12121A", border: "1px solid #2A2A3A" }}
              >
                <p className="text-xs mb-4" style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}>
                  // Infos pratiques
                </p>
                <ul className="space-y-3">
                  {[
                    ["Réponse sous", "24h ouvrées"],
                    ["Appel découverte", "Gratuit, 30 min"],
                    ["Acompte", "30% à la commande"],
                    ["Paiement", "Virement SEPA"],
                  ].map(([k, v]) => (
                    <li key={k} className="flex justify-between text-sm">
                      <span style={{ color: "#8886A0" }}>{k}</span>
                      <span style={{ color: "#F0EFF8", fontFamily: "var(--font-geist-mono)" }}>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
