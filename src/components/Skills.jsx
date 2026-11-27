import { Brain, Server, Cpu, Database, Code2, Terminal, Award } from "lucide-react";
import { skillCategories, achievements } from "../data/portfolio";

const iconMap = {
  brain: Brain,
  server: Server,
  cpu: Cpu,
  database: Database,
  code: Code2,
  terminal: Terminal,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="font-mono-code text-emerald-400 text-xs uppercase tracking-widest mb-2">
            03. Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Technical <span className="text-emerald-400">Skills</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => {
            const Icon = iconMap[cat.icon] || Code2;
            return (
              <div
                key={cat.title}
                className="bg-zinc-900/60 border border-zinc-800 hover:border-emerald-500/40 rounded-2xl p-6 transition"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-code px-3 py-1.5 text-xs rounded-lg bg-zinc-800/90 text-zinc-200 border border-zinc-700/70 hover:border-emerald-400/50 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Achievements Sub-section */}
        <div id="achievements" className="mt-20 pt-16 border-t border-zinc-900">
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-6 h-6 text-emerald-400" />
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Honors &amp; <span className="text-emerald-400">Achievements</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {achievements.map((item) => (
              <div
                key={item.title}
                className="bg-zinc-900/60 border border-zinc-800 hover:border-emerald-500/40 rounded-2xl p-6 transition"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="font-bold text-white text-base">{item.title}</h4>
                  <span className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
                    {item.badge}
                  </span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
