"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 18 });
  const blob1X = useTransform(springX, [-1, 1], [-35, 35]);
  const blob1Y = useTransform(springY, [-1, 1], [-25, 25]);
  const blob2X = useTransform(springX, [-1, 1], [25, -25]);
  const blob2Y = useTransform(springY, [-1, 1], [20, -20]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-16"
    >
      {/* Squiggly line */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d="M 120 -30 C 180 120, 40 200, 160 340 C 280 480, 80 520, 200 680 C 320 840, 500 700, 460 880"
          stroke="#0066FF"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity={0.18}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, ease: "easeInOut", delay: 0.3 }}
        />
        <motion.path
          d="M 1300 -20 C 1180 80, 1380 220, 1200 360 C 1020 500, 1260 580, 1080 700 C 900 820, 1100 860, 980 940"
          stroke="#0066FF"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity={0.1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.8, ease: "easeInOut", delay: 0.5 }}
        />
      </svg>

      {/* Ambient blobs */}
      <motion.div
        style={{ x: blob1X, y: blob1Y }}
        className="pointer-events-none absolute top-[15%] left-[15%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-[0.15] bg-[#0066FF]"
      />
      <motion.div
        style={{ x: blob2X, y: blob2Y }}
        className="pointer-events-none absolute bottom-[15%] right-[15%] w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.10] bg-[#0066FF]"
      />

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-5xl mx-auto w-full"
      >
        {/* Availability badge */}
        <motion.div variants={itemVariants} className="mb-8 inline-flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0066FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#0066FF]" />
          </span>
          <span className="text-sm font-medium text-gray-400 tracking-widest uppercase">
            Disponible pour de nouveaux projets
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-[90px] font-black tracking-tight leading-[1.0] mb-6"
        >
          Bonjour, je suis{" "}
          <span className="text-[#0066FF]">Gustave Andreani</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 tracking-tight mb-8"
        >
          Je crée des sites web performants et mémorables.
        </motion.p>

        {/* Sub-copy */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Développeur web freelance spécialisé dans la création d&apos;expériences digitales
          qui convertissent les visiteurs en clients.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.06, boxShadow: "0 20px 50px rgba(0,102,255,0.30)" }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold text-sm bg-[#0066FF] shadow-lg shadow-blue-200"
          >
            Voir mes projets
            <ArrowUpRight size={15} />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, borderColor: "#0066FF" }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm text-gray-600 bg-white border border-gray-200 hover:text-[#0066FF] transition-colors duration-200"
          >
            Me contacter
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={itemVariants}
          className="mt-20 inline-flex items-center gap-10 px-10 py-5 rounded-2xl bg-gray-50 border border-gray-100"
        >
          {[
            { value: "30+", label: "Projets livrés" },
            { value: "5 ans", label: "D'expérience" },
            { value: "100%", label: "Clients satisfaits" },
          ].map((stat, i) => (
            <div key={stat.label} className="text-center flex items-center gap-10">
              <div>
                <div className="text-2xl font-black text-[#0066FF]">{stat.value}</div>
                <div className="text-xs text-gray-400 tracking-wider mt-0.5">{stat.label}</div>
              </div>
              {i < 2 && <div className="w-px h-8 bg-gray-200" />}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.2em] text-gray-300 uppercase">Défiler</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-gray-300" />
        </motion.div>
      </motion.div>
    </section>
  );
}
