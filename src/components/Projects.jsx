import { ArrowUpRight, Clapperboard, ListChecks, MapPinned } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects } from "../data/data";

const icons = { "Movie App": Clapperboard, "Quiz App": ListChecks, "Trip List": MapPinned };

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-secondary">
              Featured Projects
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">My Projects</h2>
          </div>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-primary/40 px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-primary/10"
          >
            View All Projects <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = icons[project.title] ?? Clapperboard;
            return (
              <div
                key={project.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                <div
                  className={`flex h-40 items-center justify-center bg-gradient-to-br ${project.accent}`}
                >
                  <Icon size={44} className="text-white/80" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-lg font-semibold">{project.title}</h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-bg px-3 py-1 text-[11px] font-medium text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
                    <a
                      href={project.github}
                      className="flex items-center gap-1.5 text-text-secondary transition-colors hover:text-text-primary"
                    >
                      <GithubIcon size={16} /> Code
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center gap-1 font-medium text-secondary transition-colors hover:text-accent"
                    >
                      Live Demo <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
