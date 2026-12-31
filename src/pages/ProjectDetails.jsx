import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.id === id
  );

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-white">
        <div className="text-center">
          <p className="text-sm text-indigo-400">404</p>

          <h1 className="mt-3 text-4xl font-semibold">
            Project not found
          </h1>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black"
          >
            <ArrowLeft size={16} />
            Back to portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-32">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>

        <header className="mt-16 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm uppercase tracking-[0.2em] text-indigo-400">
              {project.category}
            </span>

            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/50">
              {project.status}
            </span>
          </div>

          <h1 className="mt-5 text-5xl font-semibold tracking-tight md:text-7xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-xl leading-8 text-white/45">
            {project.subtitle}
          </p>
        </header>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_280px]">
          <div>
            <section>
              <p className="text-xs uppercase tracking-[0.2em] text-indigo-400">
                Overview
              </p>

              <p className="mt-4 text-lg leading-8 text-white/60">
                {project.description}
              </p>
            </section>

            <section className="mt-16">
              <p className="text-xs uppercase tracking-[0.2em] text-indigo-400">
                The Problem
              </p>

              <p className="mt-4 leading-8 text-white/55">
                {project.problem}
              </p>
            </section>

            <section className="mt-16">
              <p className="text-xs uppercase tracking-[0.2em] text-indigo-400">
                Approach
              </p>

              <p className="mt-4 leading-8 text-white/55">
                {project.approach}
              </p>
            </section>

            <section className="mt-16">
              <p className="text-xs uppercase tracking-[0.2em] text-indigo-400">
                Development Status
              </p>

              <p className="mt-4 leading-8 text-white/55">
                This project page will be expanded with the actual
                implementation details, datasets, experiments,
                evaluation results, deployment information and
                future work as the portfolio content is finalized.
              </p>
            </section>
          </div>

          <aside>
            <div className="sticky top-28 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                Technologies
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full bg-white/[0.05] px-3 py-2 text-xs text-white/50"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {(project.github || project.demo) && (
                <div className="mt-8 flex flex-col gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-white/60 transition hover:text-white"
                    >
                      GitHub
                      <ExternalLink size={16} />
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm text-white/60 transition hover:text-white"
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default ProjectDetails;
