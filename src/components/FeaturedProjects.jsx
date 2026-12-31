import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

function FeaturedProjects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.25em] text-indigo-400">
              Selected Work
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Things I've been building.
            </h2>

            <p className="mt-5 leading-7 text-white/50">
              A collection of machine-learning, GenAI, agentic AI
              and research-oriented projects.
            </p>
          </div>

          <a
            href="#all-projects"
            className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
          >
            View all work
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="mt-14 grid gap-5">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured
            />
          ))}
        </div>

        <div
          id="all-projects"
          className="mt-5 grid gap-5 md:grid-cols-2"
        >
          {otherProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
