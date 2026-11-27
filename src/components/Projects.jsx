import { ExternalLink, Layers, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/portfolio";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="font-mono-code text-emerald-400 text-xs uppercase tracking-widest mb-2">
            02. Engineering Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Featured <span className="text-emerald-400">Projects</span>
          </h2>
          <p className="text-zinc-400 mt-3 max-w-2xl text-sm sm:text-base">
            End-to-end AI systems, retrieval pipelines, static/graph code analyzers, and full-stack web applications.
          </p>
        </div>

        {/* Flagship Projects */}
        <div className="grid lg:grid-cols-2 gap-8">
          {featured.map((project) => (
            <article
              key={project.title}
              className="group bg-zinc-900/70 border border-zinc-800 hover:border-emerald-500/50 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 shadow-xl shadow-black/20"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-emerald-400 uppercase tracking-wider mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-xs text-zinc-400 mt-1">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="p-2.5 rounded-xl bg-zinc-800/80 border border-zinc-700/70 text-zinc-300 hover:text-white hover:border-emerald-400/50 transition"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Live Demo`}
                        className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-400 hover:text-zinc-950 transition"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-zinc-300 text-sm leading-relaxed mt-5">
                  {project.description}
                </p>

                {/* Key Metrics Grid */}
                {project.metrics && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="bg-zinc-950/80 border border-zinc-800/90 rounded-xl p-3"
                      >
                        <p className="font-mono-code text-xs sm:text-sm font-bold text-emerald-400">
                          {m.value}
                        </p>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Technical Highlights */}
                {project.highlights && (
                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((point, index) => (
                      <li
                        key={index}
                        className="text-zinc-400 text-sm leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-emerald-400 mt-1 text-xs">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-800/80">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code text-xs text-zinc-300 bg-zinc-800/90 border border-zinc-700/60 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-5 mt-5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-emerald-400 transition"
                    >
                      <FaGithub className="w-4 h-4" />
                      Source Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Deployment
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Projects */}
        <div className="mt-16">
          <div className="flex items-center gap-2.5 mb-7">
            <Layers className="w-5 h-5 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">
              Additional <span className="text-emerald-400">Projects</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {other.map((project) => (
              <article
                key={project.title}
                className="bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/40 rounded-2xl p-6 flex flex-col justify-between transition"
              >
                <div>
                  <p className="font-mono-code text-emerald-400 text-xs uppercase tracking-wider mb-2">
                    {project.category}
                  </p>
                  <h4 className="text-lg font-bold text-white">
                    {project.title}
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mt-3">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {(project.stack || []).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-code text-[11px] text-zinc-300 bg-zinc-800 px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-emerald-400 transition"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
