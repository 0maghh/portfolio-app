"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, scaleOnHover } from "@/lib/animations";

const skills = [
  {
    category: "Programming",
    items: ["Python", "JavaScript", "TypeScript"]
  },
  {
    category: "Web Development",
    items: ["React", "Next.js", "Tailwind CSS"]
  },
  {
    category: "Data & Big Data",
    items: ["SQL", "Data processing", "Big Data fundamentals"]
  },
  {
    category: "Tools & Concepts",
    items: [
      "Git",
      "Linux",
      "VS Code",
      "Cursor",
      "Distributed systems",
      "Automation systems"
    ]
  }
];

export default function Skills() {
  return (
    <section className="section-wrapper">
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="space-y-8"
      >
        <motion.div variants={fadeInUp}>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
            Skills
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
            A mix of Big Data &amp; AI engineering, web development, and
            automation skills focused on building data-driven applications.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.12)}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skills.map((group) => (
            <SkillCard key={group.category} group={group} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function SkillCard({
  group
}: {
  group: { category: string; items: string[] };
}) {
  return (
    <motion.div
      variants={fadeInUp}
      {...scaleOnHover}
      className="relative overflow-hidden rounded-3xl glass-panel p-4 shadow-lg shadow-black/40"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">
          {group.category}
        </h3>
        <ul className="space-y-1.5 text-sm text-slate-300">
          {group.items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-cyan-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

