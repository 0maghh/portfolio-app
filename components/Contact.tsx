"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const socials = [
  { label: "GitHub", href: "https://github.com/0maghh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/omar-gharbi-/" }
];

export default function Contact() {
  return (
    <section className="section-wrapper">
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-2xl space-y-8 text-center"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl"
        >
          Let&apos;s build something.
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          Based in Tunisia, I&apos;m interested in projects around data
          engineering, AI, automation systems, and modern web applications. If
          that sounds like what you&apos;re building, I&apos;d love to hear
          about it.
        </motion.p>

        <motion.div variants={fadeInUp} className="space-y-4">
          <a
            href="mailto:omargharbi277@gmail.com"
            className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-2.5 text-sm font-medium text-slate-950 shadow-glow transition hover:bg-cyan-400"
          >
            omargharbi277@gmail.com
          </a>

          <div className="flex justify-center gap-4 text-sm text-slate-300">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-200"
              >
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

