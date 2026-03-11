"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, scaleOnHover } from "@/lib/animations";

const projects = [
  {
    title: "SynexFlow – AI Productivity Platform",
    description:
      "SynexFlow is an AI-powered productivity platform designed to improve task management and collaboration through intelligent automation and real-time insights.",
    tech: ["React", "Next.js", "Node.js", "Databases", "AI integrations"],
    live: "#",
    repo: "#"
  },
  {
    title: "Pocket Money Doc – Learning Platform",
    description:
      "Pocket Money Doc is a web-based educational platform that connects students with affordable tutors across multiple domains, featuring user authentication, dynamic course categories, and a modern responsive interface.",
    tech: ["React.js", "Vite", "Supabase", "TypeScript", "HTML", "CSS"],
    live: "#",
    repo: "#"
  },
  {
    title: "Transport National Tunisie – Logistics Management",
    description:
      "A Java Jakarta EE web application for managing a national transport company, centralizing trucks, drivers, routes, missions, maintenance, and an admin dashboard with real-time operational status.",
    tech: [
      "Java Jakarta EE",
      "Servlets",
      "JSP / JSTL",
      "JPA / Hibernate",
      "MySQL",
      "Tomcat",
      "Bootstrap 5",
      "Maven"
    ],
    live: "#",
    repo: "#"
  },
  {
    title: "Linux Network Infrastructure Project",
    description:
      "Design, deployment, and testing of a complete Linux-based network infrastructure in a virtualized environment, providing DHCP, DNS, web hosting, FTP, NFS file sharing, and internal email services with security and automation mechanisms.",
    tech: [
      "Linux (Ubuntu Server)",
      "Apache2",
      "Bind9 DNS",
      "ISC-DHCP",
      "VSFTPD",
      "NFS",
      "Postfix",
      "Dovecot",
      "UFW Firewall",
      "CRON",
      "Virtualized Network Environment"
    ],
    live: "#",
    repo: "#"
  },
  {
    title: "ROSA – System Analysis and Optimization",
    description:
      "ROSA is a project focused on analyzing and improving system performance through structured evaluation and optimization techniques, identifying inefficiencies and proposing improvements to increase reliability and operational efficiency.",
    tech: ["System analysis tools", "Documentation tools", "Engineering methodologies"],
    live: "#",
    repo: "#"
  },
  {
    title: "Nightshade Escape – 2D Stealth Platformer",
    description:
      "A 2D cyberpunk stealth platformer where the player controls Asha, a Nightshade Runner, using shadows, power-ups, and careful movement to avoid enemy detection.",
    tech: ["Java", "JavaFX", "Object-Oriented Design", "Design Patterns"],
    live: "#",
    repo: "#"
  },
  {
    title: "Hadoop MapReduce Data Processing",
    description:
      "A big data project focused on processing large datasets using Hadoop MapReduce, exploring distributed computing, data aggregation, and large-scale data pipelines.",
    tech: ["Hadoop", "Python", "Linux", "MapReduce"],
    live: "#",
    repo: "#"
  },
  {
    title: "Automation & Industrial Informatics Projects",
    description:
      "Multiple academic projects centered on automation systems and industrial computing, involving automation workflows, industrial monitoring, control logic, SCADA concepts, and industrial data processing.",
    tech: ["Automation systems", "Industrial computing", "SCADA concepts"],
    live: "#",
    repo: "#"
  },
  {
    title: "NoSQL Database Project – Elasticsearch & Kibana",
    description:
      "A NoSQL data project using Elasticsearch to index and query a movie dataset, with Kibana visualizations (histograms, pie charts) to explore distributions by year, genre, and ratings using aggregations and the Elasticsearch Query DSL.",
    tech: ["Elasticsearch", "Kibana", "JSON", "NoSQL", "Data visualization"],
    live: "#",
    repo: "#"
  }
];

export default function Projects() {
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
            Projects
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
            Selected projects that reflect my path from industrial automation to
            Big Data &amp; AI engineering—combining data systems, automation,
            and modern web development.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.12)}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function ProjectCard({
  project
}: {
  project: (typeof projects)[number];
}) {
  return (
    <motion.article
      variants={fadeInUp}
      {...scaleOnHover}
      className="group relative flex flex-col rounded-3xl glass-panel p-5 shadow-lg shadow-black/40"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/15 via-transparent to-purple-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex flex-1 flex-col space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-100">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-slate-300">
            {project.description}
          </p>
        </div>

        <ul className="mt-1 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full bg-white/5 px-2.5 py-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-slate-300"
            >
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex gap-3 text-xs font-medium text-cyan-200">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-cyan-100"
          >
            Live
            <span aria-hidden>↗</span>
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-slate-300 hover:text-cyan-100"
          >
            Code
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

