"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Instagram, Mail, ArrowUpRight, Copy, Check } from "lucide-react";

const EMAIL = "gustave.andreani@gmail.com";

const links = [
  {
    icon: Mail,
    label: "Email",
    handle: EMAIL,
    href: "mailto:" + EMAIL,
    isEmail: true,
  },
  {
    icon: Github,
    label: "GitHub",
    handle: "@GANDREANI27",
    href: "https://github.com/GANDREANI27",
    isEmail: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "Gustave Andreani",
    href: "https://linkedin.com",
    isEmail: false,
  },
  {
    icon: Instagram,
    label: "Instagram",
    handle: "@gustave.andreani",
    href: "http://instagram.com/gustave.andreani/",
    isEmail: false,
  },
];

function CopyIcon({ copied }: { copied: boolean }) {
  return (
    <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center">
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 600, damping: 20 }}
          >
            <Check size={15} className="text-[#0066FF]" />
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 600, damping: 20 }}
          >
            <Copy size={15} className="text-gray-300 group-hover:text-[#0066FF] transition-colors duration-200" />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}


function LinkCard({
  link,
  index,
  inView,
  emailCopied,
  onEmailClick,
}: {
  link: typeof links[number];
  index: number;
  inView: boolean;
  emailCopied: boolean;
  onEmailClick: (e: React.MouseEvent) => void;
}) {
  const Icon = link.icon;

  return (
    <motion.a
      href={link.href}
      target={link.href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      onClick={link.isEmail ? onEmailClick : undefined}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.35 + index * 0.08 }}
      whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(0,102,255,0.12)" }}
      whileTap={{ scale: 0.97 }}
      className="group flex items-center gap-4 p-5 rounded-2xl border border-gray-100 bg-white text-left transition-shadow duration-300"
    >
      <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-110">
        <Icon size={18} className="text-[#0066FF]" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-0.5">
          {link.label}
        </div>
        <div className="text-sm font-semibold text-gray-800 truncate">
          {link.isEmail && emailCopied ? "Copié !" : link.handle}
        </div>
      </div>
      {link.isEmail ? (
        <CopyIcon copied={emailCopied} />
      ) : (
        <ArrowUpRight
          size={15}
          className="text-gray-300 group-hover:text-[#0066FF] transition-colors duration-200 flex-shrink-0"
        />
      )}
    </motion.a>
  );
}

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [emailCopied, setEmailCopied] = useState(false);

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(EMAIL).then(() => {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 1500);
    });
  };

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="pointer-events-none absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full blur-[130px] opacity-[0.08] bg-[#0066FF]" />
      <div className="pointer-events-none absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[130px] opacity-[0.06] bg-[#0066FF]" />

      <div className="max-w-4xl mx-auto text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <div className="h-px w-10 bg-[#0066FF]" />
          <span className="text-sm font-semibold tracking-widest uppercase text-[#0066FF]">Contact</span>
          <div className="h-px w-10 bg-[#0066FF]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-4"
        >
          Construisons quelque chose{" "}
          <span className="text-[#0066FF]">de remarquable</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-400 max-w-xl mx-auto mb-14 leading-relaxed"
        >
          Vous avez un projet en tête ? Je serais ravi d&apos;en entendre parler.
          Contactez-moi via l&apos;un des canaux ci-dessous et je vous répondrai sous 24 heures.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto"
        >
          {links.map((link, i) => (
            <LinkCard
              key={link.label}
              link={link}
              index={i}
              inView={inView}
              emailCopied={emailCopied}
              onEmailClick={handleEmailClick}
            />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 text-xs text-gray-300 tracking-wide"
        >
          Réponse habituelle sous un jour ouvré &mdash; parlons-en.
        </motion.p>
      </div>
    </section>
  );
}
