"use client";

import ScrollReveal from "@/components/ScrollReveal";
import VideoCard from "@/components/VideoCard";

const allProjects = [
  {
    id: 1,
    title: "Reel",
    category: "Reel",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611218/gbzfinalss_uev9mv.mp4",
    posterSrc: "/videos/miniature-reel.png",
    tags: ["Montage rythmique", "Animation"],
    portrait: true,
  },
  {
    id: 2,
    title: "Pub",
    category: "Publicité",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611215/reelpub_gouwaj.mp4",
    posterSrc: "/videos/reelpub.png",
    tags: ["Publicité", "Animation 3D"],
    portrait: true,
  },
  {
    id: 3,
    title: "Minuty",
    category: "Brand Content",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611216/minuty_u5frpa.mp4",
    posterSrc: "/videos/minuty.png",
    tags: ["Montage narratif", "Motion Design"],
    portrait: true,
  },
  {
    id: 4,
    title: "Publicité Coach",
    category: "Publicité",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611215/publicit%C3%A9coach_ktbwmg.mp4",
    posterSrc: "",
    tags: ["Publicité", "Montage rythmique"],
    portrait: true,
  },
  {
    id: 5,
    title: "Ads",
    category: "Publicité",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611209/ads_p2je1k.mp4",
    posterSrc: "",
    tags: ["Publicité", "Social Media"],
    portrait: true,
  },
  {
    id: 6,
    title: "Reel Muscu",
    category: "Reel",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611222/reel_muscu_xedvm1.mp4",
    posterSrc: "",
    tags: ["Fitness", "Montage rythmique"],
    portrait: true,
  },
  {
    id: 7,
    title: "Reel Muscu 2",
    category: "Reel",
    duration: "",
    videoSrc: "https://res.cloudinary.com/dbaq1jnhn/video/upload/v1778611221/reel_muscu_2_ppzkti.mp4",
    posterSrc: "",
    tags: ["Fitness", "Montage rythmique"],
    portrait: true,
  },
];

export default function WorksPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal>
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ fontFamily: "var(--font-geist-mono)", color: "#7F77DD" }}
          >
            // Travaux
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
            Tous mes{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #7F77DD, #8B2FFF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              projets
            </span>
          </h1>
          <p className="text-lg max-w-xl mt-4" style={{ color: "#8886A0" }}>
            Survolez une vignette pour voir un aperçu vidéo.
          </p>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {allProjects.map((project) => (
            <div key={project.id}>
              <VideoCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
