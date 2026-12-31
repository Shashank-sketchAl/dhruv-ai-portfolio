import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const statusStyles = {
  "In Progress":
    "border-amber-300/20 bg-amber-300/10 text-amber-300",

  Prototype:
    "border-purple-300/20 bg-purple-300/10 text-purple-300",

  Completed:
    "border-emerald-300/20 bg-emerald-300/10 text-emerald-300",

  Project:
    "border-blue-300/20 bg-blue-300/10 text-blue-300",
};

function ProjectCard({ project, featured = false }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] ${
        featured ? "p-8 md:p-10" : "p-7"
      }`}
    >
      <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-indigo-500/[0.05] blur-[90px] transition group-hover:bg-indigo-500/[0.09]" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-sm text-white/25">
            {project.number}
          </span>

          <span
            className={`rounded-full border px-3 py-1 text-[11px] ${
              statusStyles[project.status] || statusStyles.Project
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-indigo-400">
          {project.category}
        </p>

        <h3
          className={`mt-3 font-semibold tracking-tight ${
            featured
              ? "text-3xl md:text-4xl"
              : "text-2xl"
          }`}
        >
          {project.title}
        </h3>

        <p className="mt-2 text-sm text-white/40">
          {project.subtitle}
        </p>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-white/55">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-xs text-white/45"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-indigo-300"
          >
            Case Study
            <ArrowUpRight size={15} />
          </Link>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
            >
              GitHub
              <ExternalLink size={14} />
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
            >
              Demo
              <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
