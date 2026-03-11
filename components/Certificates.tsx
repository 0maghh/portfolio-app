"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const certificates = [
  {
    title: "Version Control with Git",
    issuer: "Coursera",
    details:
      "Covers Git fundamentals, branching strategies, merging, and collaborative version control workflows."
  },
  {
    title: "EF SET English Certificate – 74/100 (C2 Proficient)",
    issuer: "EF SET",
    details:
      "C2 Proficient level, demonstrating advanced English comprehension and communication skills."
  },
  {
    title: "Containers & Kubernetes Essentials",
    issuer: "IBM",
    details:
      "Introduces containerization concepts, Docker basics, and Kubernetes orchestration for modern cloud-native applications."
  },
  {
    title: "Python for Data Science",
    issuer: "IBM",
    details:
      "Covers Python for data analysis, including data structures, NumPy, pandas, and basic visualization."
  },
  {
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    details:
      "Explores core deep learning concepts, neural networks, and practical applications using modern frameworks."
  },
  {
    title: "Introduction to C++",
    issuer: "Simplilearn",
    details:
      "Introduces C++ syntax, object-oriented programming fundamentals, and core language features."
  },
  {
    title: "Machine Learning Algorithms",
    issuer: "UniAthena",
    details:
      "Focuses on key machine learning algorithms and their applications, from supervised models to evaluation techniques."
  }
];

export default function Certificates() {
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
            Certificates
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
            Certifications that support my journey in software engineering, data
            science, and AI.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.08)}
          className="grid gap-4 md:grid-cols-2"
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.title}
              variants={fadeInUp}
              className="rounded-3xl glass-panel p-4 shadow-lg shadow-black/40"
            >
              <h3 className="text-sm font-semibold text-slate-100">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-cyan-300">
                {cert.issuer}
              </p>
              <p className="mt-2 text-sm text-slate-300">{cert.details}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

