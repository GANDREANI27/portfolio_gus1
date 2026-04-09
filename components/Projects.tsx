"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";

interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string | null;
  placeholderColor: string;
  liveUrl: string;
}

const visibleProjects: Project[] = [
  {
    title: "4MOVE",
    description: "Site vitrine pour une application de coaching sportif. Interface multilingue avec animations fluides et design épuré.",
    tags: ["HTML", "CSS", "JS"],
    image: "/projects/4move.png",
    placeholderColor: "#0066FF",
    liveUrl: "#",
  },
  {
    title: "CODARIS",
    description: "Site corporate pour une société de services numériques. Design professionnel et moderne.",
    tags: ["HTML", "CSS", "JS"],
    image: "/projects/codaris.png",
    placeholderColor: "#1e3a5f",
    liveUrl: "#",
  },
  {
    title: "Blizz'Art",
    description: "Portfolio en ligne pour une artiste peintre. Galerie immersive mettant en valeur ses œuvres.",
    tags: ["HTML", "CSS", "JS"],
    image: "/projects/blizzart.png",
    placeholderColor: "#111827",
    liveUrl: "#",
  },
];

const hiddenProjects: Project[] = [
  {
    title: "iSave",
    description: "Application web de gestion d'épargne personnelle. Tableaux de bord intuitifs et suivi des objectifs financiers.",
    tags: ["HTML", "CSS"],
    image: "/projects/isave.png",
    placeholderColor: "#0f4c81",
    liveUrl: "#",
  },
  {
    title: "Ancien Portfolio",
    description: "Mon portfolio précédent. Première version entièrement codée à la main, avec plusieurs projets intégrés.",
    tags: ["HTML", "CSS", "JS"],
    image: "/projects/old_portfolio.png",
    placeholderColor: "#374151",
    liveUrl: "#",
  },
];

function ProjectCard({ project, index, inView, delay = 0 }: {
  project: Project;
  index: number;
  inView: boolean;
  delay?: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: delay + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden h-72 cursor-default"
      style={{
        boxShadow: hovered
          ? "0 24px 60px rgba(0,0,0,0.16)"
          : "0 2px 16px rgba(0,0,0,0.07)",
        transition: "box-shadow 0.4s ease",
      }}
    >
      {/* Background */}
      {project.image ? (
        <>
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top transition-transform duration-700 ease-out"
            style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
          />
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.05) 100%)",
              opacity: hovered ? 1 : 0.75,
            }}
          />
        </>
      ) : (
        <div className="absolute inset-0" style={{ backgroundColor: project.placeholderColor }}>
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)`,
              backgroundSize: "24px 24px",
            }}
          />
        </div>
      )}

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <motion.div
          animate={{ y: hovered ? 0 : 5, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex flex-wrap gap-1.5 mb-2"
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-white border border-white/20"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        <h3 className="text-white font-black text-xl leading-tight mb-1.5">{project.title}</h3>

        <motion.p
          animate={{ y: hovered ? 0 : 8, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.28 }}
          className="text-white/75 text-xs leading-relaxed mb-4"
        >
          {project.description}
        </motion.p>

        <motion.a
          href={project.liveUrl}
          animate={{ y: hovered ? 0 : 10, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-1.5 self-start text-xs font-semibold px-4 py-2 rounded-full bg-white text-[#0066FF] hover:bg-blue-50 transition-colors duration-200"
        >
          Voir le site <ArrowUpRight size={12} />
        </motion.a>
      </div>

      {/* Resting arrow */}
      <motion.div
        animate={{ opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center"
      >
        <ArrowUpRight size={14} className="text-white" />
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-[0.06] bg-[#0066FF]" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div ref={headerRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="h-px w-10 bg-[#0066FF]" />
            <span className="text-sm font-semibold tracking-widest uppercase text-[#0066FF]">Projets</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Projets{" "}
              <span className="text-[#0066FF]">sélectionnés</span>
            </h2>
            <p className="text-gray-400 max-w-xs text-sm leading-relaxed">
              Passez la souris sur une carte pour en savoir plus.
            </p>
          </motion.div>
        </div>

        {/* Main grid */}
        <div ref={gridRef} className="grid md:grid-cols-3 gap-5">
          {visibleProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} inView={gridInView} />
          ))}
        </div>

        {/* Hidden projects */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid md:grid-cols-3 gap-5 mt-5">
                {hiddenProjects.map((project, i) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={i}
                    inView={showMore}
                    delay={0.1}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Show more button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={gridInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-10"
        >
          <motion.button
            onClick={() => setShowMore((v) => !v)}
            whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(0,102,255,0.15)" }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gray-200 bg-white text-sm font-semibold text-gray-600 hover:text-[#0066FF] hover:border-[#0066FF] transition-colors duration-200"
          >
            {showMore ? "Voir moins" : "Voir plus"}
            <motion.span
              animate={{ rotate: showMore ? 180 : 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ChevronDown size={15} />
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
