"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  year: string;
}

const projects: Project[] = [
  {
    title: "Lumina SaaS",
    description:
      "Application web B2B pour une startup d'analytique. Construite avec Next.js, Supabase et un design system sur mesure. LCP inférieur à 1 seconde sur toutes les pages.",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    liveUrl: "#",
    repoUrl: "#",
    year: "2024",
  },
  {
    title: "Vivid Studio",
    description:
      "Portfolio et plateforme de réservation pour une agence créative. Transitions fluides, animations au scroll et CMS personnalisé pour la gestion du contenu.",
    tags: ["React", "Framer Motion", "Sanity CMS", "GSAP"],
    liveUrl: "#",
    repoUrl: "#",
    year: "2024",
  },
  {
    title: "Pulse Commerce",
    description:
      "Boutique e-commerce headless pour une marque de mode. Filtres dynamiques, liste de souhaits et animations panier entièrement personnalisés.",
    tags: ["Next.js", "Shopify", "GraphQL", "Framer Motion"],
    liveUrl: "#",
    repoUrl: "#",
    year: "2023",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      className="group relative rounded-3xl border border-gray-100 bg-white overflow-hidden cursor-default"
      style={{
        boxShadow: hovered
          ? "0 20px 60px rgba(0,102,255,0.12)"
          : "0 2px 20px rgba(0,0,0,0.04)",
        transition: "box-shadow 0.4s ease",
      }}
    >
      {/* Top accent bar */}
      <div className="h-1 w-full bg-[#0066FF]" />

      {/* Card visual area */}
      <div className="relative h-52 bg-blue-50 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #0066FF40 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
        />
        <motion.div
          animate={hovered ? { scale: 1.05, rotate: -1 } : { scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="relative z-10 w-40 h-28 rounded-xl bg-white/80 backdrop-blur-sm shadow-xl border border-white/60 flex flex-col p-3 gap-2"
        >
          <div className="h-2 w-12 rounded-full bg-[#0066FF]" />
          <div className="h-1.5 w-20 rounded-full bg-gray-200" />
          <div className="h-1.5 w-16 rounded-full bg-gray-200" />
          <div className="mt-auto flex gap-1.5">
            <div className="h-5 w-10 rounded-md bg-blue-100" />
            <div className="h-5 w-10 rounded-md bg-gray-100" />
          </div>
        </motion.div>

        <div className="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full text-white bg-[#0066FF]">
          {project.year}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-50 border border-gray-100 text-gray-500"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={project.liveUrl}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white px-4 py-2 rounded-full bg-[#0066FF] hover:bg-[#0052CC] transition-colors duration-200 hover:scale-105 active:scale-95"
          >
            Voir le site <ArrowUpRight size={12} />
          </a>
          <a
            href={project.repoUrl}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 px-3 py-2 rounded-full border border-gray-100 hover:border-gray-200 transition-all duration-200"
          >
            <Github size={13} /> Code
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[120px] opacity-[0.06] bg-[#0066FF]" />

      <div className="max-w-6xl mx-auto">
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
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Projets{" "}
              <span className="text-[#0066FF]">sélectionnés</span>
            </h2>
            <p className="text-gray-400 max-w-xs text-sm leading-relaxed">
              Quelques projets dont je suis fier. Chacun a résolu de vrais problèmes pour de vraies personnes.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
