"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeIn } from "@/lib/animations";

const SECTIONS = [
  "hero",
  "about",
  "skills",
  "certificates",
  "projects",
  "contact"
] as const;

type SectionId = (typeof SECTIONS)[number];

const navVariants = {
  hidden: { y: -24, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }
  }
};

export default function Navbar() {
  const [active, setActive] = useState<SectionId>("hero");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(section);
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const handleNavClick = (id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="show"
      className="sticky top-0 z-30"
    >
      <div className="section-wrapper">
        <div className="mt-4 flex items-center justify-between rounded-full glass-panel px-4 py-2 shadow-lg shadow-black/40 backdrop-blur-xl">
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-2"
          >
            <span className="h-8 w-8 rounded-full bg-gradient-to-tr from-cyan-400 to-sky-500 shadow-glow" />
            <span className="text-sm font-semibold tracking-wide text-slate-100">
              Omar Gharbi
            </span>
          </button>

          <nav className="hidden items-center gap-6 text-xs font-medium uppercase tracking-[0.18em] text-slate-300 md:flex">
            {SECTIONS.map((id) => (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={`relative pb-1 transition-colors ${
                  active === id ? "text-cyan-300" : "hover:text-cyan-200"
                }`}
              >
                {id}
                {active === id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-cyan-300"
                  />
                )}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-100 ring-1 ring-white/10 md:hidden"
          >
            <span className="sr-only">Toggle navigation</span>
            <div className="flex h-4 w-4 flex-col justify-between">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  variants={fadeIn}
                  initial={false}
                  animate={{
                    rotate: open && i === 1 ? 45 : open && i === 0 ? -45 : 0,
                    opacity: open && i === 2 ? 0 : 1,
                    y: open ? (i === 0 ? 2 : i === 1 ? -2 : 0) : 0
                  }}
                  transition={{ duration: 0.2 }}
                  className="block h-[2px] w-full rounded-full bg-slate-100"
                />
              ))}
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="section-wrapper md:hidden"
          >
            <div className="mt-3 rounded-3xl glass-panel px-4 py-3 text-sm text-slate-200">
              {SECTIONS.map((id) => (
                <button
                  key={id}
                  onClick={() => handleNavClick(id)}
                  className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 capitalize transition-colors ${
                    active === id
                      ? "bg-cyan-500/15 text-cyan-200"
                      : "hover:bg-white/5"
                  }`}
                >
                  <span>{id}</span>
                  {active === id && (
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  )}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

