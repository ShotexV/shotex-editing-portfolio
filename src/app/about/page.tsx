"use client";

import ScrollReveal from "@/components/ScrollReveal";

const skills = [
  { name: "DaVinci Resolve" },
  { name: "Photoshop" },
];

const values = [
  {
    icon: "01",
    title: "Récit avant tout",
    text: "Chaque coupe, chaque transition sert l'histoire. Je ne monte pas des images, je construis une narration.",
  },
  {
    icon: "02",
    title: "Collaboration fluide",
    text: "Feedback rapide, révisions incluses, livrables en avance. Travailler avec moi doit être simple.",
  },
  {
    icon: "03",
    title: "Précision technique",
    text: "Color grading calibré, sound design soigné, exports optimisés pour chaque plateforme.",
  },
  {
    icon: "04",
    title: "Respect des délais",
    text: "Dans l'audiovisuel, le timing est tout. Je livre dans les temps, sans compromis sur la qualité.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
          >
            // À propos
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-3xl leading-tight">
            Monteur passionné,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              créatif et minutieux.
            </span>
          </h1>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          {/* Bio */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed" style={{ color: "#8886A0" }}>
                Depuis plusieurs années, je développe mes compétences en montage vidéo avec une approche centrée sur le rythme, l'impact visuel et la narration. Passionné par l'image et les formats digitaux, je travaille principalement sur des contenus pensés pour les réseaux sociaux, le branding et la création de contenu moderne.
              </p>
              <p className="text-lg leading-relaxed" style={{ color: "#8886A0" }}>
                Autodidacte et constamment en veille sur les nouvelles tendances du montage, j'ai construit mon style en analysant les codes qui captent réellement l'attention aujourd'hui : storytelling dynamique, rétention, sound design et montage fluide.
              </p>
              <p className="text-lg leading-relaxed" style={{ color: "#8886A0" }}>
                Mon objectif est simple : transformer une idée brute en une vidéo propre, engageante et efficace. Chaque projet est pour moi une occasion de créer un contenu qui marque visuellement tout en restant cohérent avec l'identité du créateur ou de la marque.
              </p>
              <p className="text-lg leading-relaxed" style={{ color: "#8886A0" }}>
                Mon approche : comprendre l'univers du client, mettre en valeur son message et livrer un montage pensé pour performer autant sur le fond que sur la forme.
              </p>

              <div
                className="flex flex-col gap-3 pt-4"
                style={{ fontFamily: "var(--font-geist-mono)" }}
              >
                {[
                  ["Disponibilité", "Projets courts & longs"],
                  ["Langues", "Français, Anglais"],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-4 text-sm">
                    <span style={{ color: "#7F77DD", minWidth: "110px" }}>{k}</span>
                    <span style={{ color: "#8886A0" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Skills */}
          <ScrollReveal direction="right" delay={0.1}>
            <div>
              <p
                className="text-xs tracking-widest uppercase mb-8"
                style={{ fontFamily: "var(--font-geist-mono)", color: "#8886A0" }}
              >
                Outils & logiciels
              </p>
              <div className="flex flex-col gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="px-4 py-3 rounded-xl text-sm"
                    style={{
                      fontFamily: "var(--font-geist-mono)",
                      color: "#F0EFF8",
                      backgroundColor: "#1A1A26",
                      border: "1px solid #2A2A3A",
                    }}
                  >
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Values */}
        <div className="mt-24">
          <ScrollReveal>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
            >
              // Ce qui me guide
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-12">Mes valeurs de travail</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.icon} delay={i * 0.08}>
                <div
                  className="p-6 rounded-2xl transition-colors duration-200 hover:border-[#7F77DD]/50"
                  style={{ backgroundColor: "#12121A", border: "1px solid #2A2A3A" }}
                >
                  <span
                    className="text-xs mb-4 block"
                    style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
                  >
                    {v.icon}
                  </span>
                  <h3 className="font-semibold text-lg mb-3">{v.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#8886A0" }}>
                    {v.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Setup */}
        <div className="mt-24">
          <ScrollReveal>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
            >
              // Mon setup
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">L'environnement de travail</h2>
            <p className="text-base mb-12 max-w-xl" style={{ color: "#8886A0" }}>
              Un setup pensé pour la performance et la précision — des outils à la hauteur des projets que je prends en charge.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScrollReveal delay={0}>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid #2A2A3A" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/videos/setup1.jpg"
                  alt="Setup de montage"
                  className="w-full h-auto object-contain"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: "1px solid #2A2A3A" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/videos/setup2.jpg"
                  alt="Setup de montage"
                  className="w-full h-auto object-contain"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
