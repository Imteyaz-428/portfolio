import { GraduationCap, Briefcase, Calendar, MapPin } from "lucide-react";
import { personalInfo, experience } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="font-mono-code text-emerald-400 text-xs uppercase tracking-widest mb-2">
            01. Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            About &amp; <span className="text-emerald-400">Experience</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Bio & Education */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 text-zinc-400 leading-relaxed text-[15px]">
              {personalInfo.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Education Card */}
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Education</h3>
                  <p className="text-xs text-zinc-500">Undergraduate Degree</p>
                </div>
              </div>

              <h4 className="font-semibold text-zinc-100">
                {personalInfo.education.degree}
              </h4>
              <p className="text-sm text-emerald-400 mt-1">
                {personalInfo.education.college}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-4 border-t border-zinc-800 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                  {personalInfo.education.duration}
                </span>
                <span className="font-mono-code px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 font-semibold">
                  CGPA: {personalInfo.education.cgpa}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Work Experience */}
          <div id="experience" className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-6">
              <Briefcase className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xl font-bold text-white">Work Experience</h3>
            </div>

            <div className="space-y-6">
              {experience.map((item) => (
                <div
                  key={item.company}
                  className="bg-zinc-900/60 border border-zinc-800 hover:border-emerald-500/40 rounded-2xl p-6 sm:p-8 transition"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-xs font-mono-code uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 mb-3">
                        {item.type}
                      </span>
                      <h4 className="text-xl font-bold text-white">
                        {item.role}
                      </h4>
                      <p className="text-emerald-400 font-medium mt-1">
                        {item.company}
                      </p>
                    </div>

                    <div className="text-left sm:text-right text-xs text-zinc-400 space-y-1">
                      <p className="font-mono-code text-zinc-300 bg-zinc-800/80 px-3 py-1.5 rounded-lg">
                        {item.duration}
                      </p>
                      <p className="inline-flex items-center gap-1 text-zinc-500">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <p className="text-zinc-300 text-sm mt-4 leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.points.map((point, i) => (
                      <li
                        key={i}
                        className="text-zinc-400 text-sm leading-relaxed flex items-start gap-2.5"
                      >
                        <span className="text-emerald-400 mt-1 text-xs">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t border-zinc-800/80">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono-code text-xs px-2.5 py-1 rounded-md bg-zinc-800/90 text-zinc-300 border border-zinc-700/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
