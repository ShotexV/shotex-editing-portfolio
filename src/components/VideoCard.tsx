"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface Project {
  id: number;
  title: string;
  category: string;
  duration: string;
  videoSrc: string;
  posterSrc?: string;
  tags: string[];
  portrait?: boolean;
}

export default function VideoCard({
  project,
  portrait,
  hideBadge = false,
}: {
  project: Project;
  portrait?: boolean;
  hideBadge?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div
      className="group relative rounded-2xl overflow-hidden cursor-pointer w-full"
      style={{
        backgroundColor: "#12121A",
        border: "1px solid #2A2A3A",
        aspectRatio: (portrait ?? project.portrait) ? "9/16" : "16/9",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Fond de secours si pas de vidéo ni poster */}
      {!project.posterSrc && !project.videoSrc && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg,
              hsl(${(project.id * 60) % 360}, 20%, 12%) 0%,
              hsl(${(project.id * 60 + 30) % 360}, 15%, 8%) 100%)`,
          }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: "rgba(127,119,221,0.15)", border: "1px solid rgba(127,119,221,0.3)" }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 3l14 9-14 9V3z" fill="#7F77DD" />
            </svg>
          </div>
        </div>
      )}

      {/* Vidéo avec poster intégré — le poster s'affiche par défaut, la vidéo au survol */}
      {project.videoSrc && (
        <video
          ref={videoRef}
          src={project.videoSrc}
          poster={project.posterSrc || undefined}
          muted
          loop
          playsInline
          preload={project.posterSrc ? "none" : "metadata"}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Overlay au survol */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to top, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.2) 50%, transparent 100%)",
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />

      {/* Infos au survol */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: hovered ? 0 : 10, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex flex-wrap gap-2 mb-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  fontFamily: "var(--font-geist-mono)",
                  backgroundColor: "rgba(127,119,221,0.2)",
                  color: "#7F77DD",
                  border: "1px solid rgba(127,119,221,0.3)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="font-semibold text-sm leading-snug" style={{ color: "#F0EFF8" }}>
            {project.title}
          </h3>
        </motion.div>
      </div>

      {/* Badge catégorie */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
        {!hideBadge && (
          <span
            className="text-xs px-2 py-1 rounded-md"
            style={{
              fontFamily: "var(--font-geist-mono)",
              backgroundColor: "rgba(10,10,15,0.7)",
              color: "#8886A0",
              backdropFilter: "blur(4px)",
            }}
          >
            {project.category}
          </span>
        )}
        {project.duration && (
          <span
            className="text-xs px-2 py-1 rounded-md"
            style={{
              fontFamily: "var(--font-geist-mono)",
              backgroundColor: "rgba(10,10,15,0.7)",
              color: "#8886A0",
              backdropFilter: "blur(4px)",
            }}
          >
            {project.duration}
          </span>
        )}
      </div>
    </motion.div>
  );
}
