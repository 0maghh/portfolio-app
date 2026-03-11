"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="section-wrapper">
      <div className="grid gap-12 py-16 md:grid-cols-[minmax(0,1.1fr),minmax(0,0.9fr)] md:items-center">
        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          <motion.p
            variants={fadeInUp}
            className="text-xs uppercase tracking-[0.3em] text-cyan-300"
          >
            Big Data &amp; AI Engineering Student · Tunisia
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="text-balance text-4xl font-semibold tracking-tight text-slate-100 sm:text-5xl md:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-400 bg-clip-text text-transparent">
              Omar Gharbi
            </span>
            .
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            Building intelligent systems, data-driven platforms, and scalable
            applications that combine data, automation, and modern web
            technologies.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap gap-4 pt-2"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-2.5 text-sm font-medium text-slate-950 shadow-glow transition hover:bg-cyan-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-cyan-500/40 bg-white/5 px-6 py-2.5 text-sm font-medium text-cyan-100 transition hover:bg-white/10"
            >
              Get in Touch
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
          className="relative mx-auto h-64 w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/20 via-sky-500/10 to-purple-500/20 blur-3xl" />
          <div className="relative h-full rounded-3xl glass-panel shadow-xl shadow-black/50">
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-slate-400">
                  Focused on
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-100">
                  Big Data, AI systems &amp; scalable apps
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs text-slate-300">
                <Metric label="Program" value="Big Data &amp; AI" />
                <Metric label="Focus" value="Data platforms" />
                <Metric label="Location" value="Tunisia" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/5 px-3 py-2">
      <p className="text-[0.65rem] uppercase tracking-[0.17em] text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-100">{value}</p>
    </div>
  );
}

