"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function About() {
  return (
    <section className="section-wrapper">
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-3xl space-y-6"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl"
        >
          About
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          className="text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          I&apos;m an engineering student specializing in Big Data and
          Artificial Intelligence with a background in Industrial Informatics
          and Automation. I enjoy working where data systems, intelligent
          algorithms, and real-world applications meet.
        </motion.p>
        <motion.p
          variants={fadeInUp}
          className="text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          Before my current engineering degree, I completed a Higher Technician
          Diploma in Automation and Industrial Informatics, where I learned how
          control systems, industrial machines, and software interact. Now I&apos;m
          focused on data engineering, AI systems, distributed computing, and
          modern web development—building tools that turn data and automation
          into efficient, scalable solutions.
        </motion.p>
      </motion.div>
    </section>
  );
}

