"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Globe, Zap, Layers } from "lucide-react";

const skills = [
  { icon: Code2, label: "Frontend", desc: "React, Next.js, TypeScript" },
  { icon: Globe, label: "Full-Stack", desc: "Node.js, REST, GraphQL" },
  { icon: Zap, label: "Performance", desc: "Core Web Vitals, SEO" },
  { icon: Layers, label: "UI & Motion", desc: "Tailwind, Framer Motion" },
];

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full blur-[120px] opacity-[0.08] bg-[#0066FF] -translate-y-1/2" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex items-center gap-3 mb-12"
        >
          <div className="h-px w-10 bg-[#0066FF]" />
          <span className="text-sm font-semibold tracking-widest uppercase text-[#0066FF]">À propos</span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-6">
              Créer le web,{" "}
              <span className="text-[#0066FF]">pixel par pixel</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-5">
              Je suis Gustave — développeur web freelance basé en France, avec 5 ans
              d&apos;expérience à construire des produits pour des startups, des agences
              et des particuliers ambitieux.
            </p>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Je m&apos;obsède sur les détails que les autres ignorent : vitesse de chargement,
              micro-interactions, typographie, et ces animations subtiles qui donnent vie
              à une expérience. Mon objectif est toujours le même — construire quelque chose
              dont vous êtes fier de montrer.
            </p>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066FF] hover:opacity-70 transition-opacity group"
            >
              Voir mes projets
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </motion.a>
          </motion.div>

          {/* Right — skill cards */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid grid-cols-2 gap-4"
          >
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(0,102,255,0.12)" }}
                  className="group p-5 rounded-2xl border border-gray-100 bg-white cursor-default transition-shadow duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors duration-300">
                    <Icon size={18} className="text-[#0066FF]" />
                  </div>
                  <div className="font-semibold text-gray-800 text-sm mb-0.5">{skill.label}</div>
                  <div className="text-xs text-gray-400">{skill.desc}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
