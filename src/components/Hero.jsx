import { ArrowRight, FileText, MapPin, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { personalInfo, stats } from "../data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-6 md:px-12 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {personalInfo.availability}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold text-zinc-300 mt-4 flex flex-wrap items-center gap-2">
              <span>{personalInfo.role}</span>
              <span className="text-zinc-600 hidden sm:inline">•</span>
              <span className="text-sm font-normal text-zinc-400 inline-flex items-center gap-1">
                <MapPin className="w-4 h-4 text-emerald-400" />
                {personalInfo.location}
              </span>
            </h2>

            <p className="text-zinc-400 text-base sm:text-lg mt-6 leading-relaxed max-w-2xl">
              {personalInfo.description}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-emerald-400 text-zinc-950 px-6 py-3.5 rounded-xl font-semibold hover:bg-emerald-300 transition shadow-lg shadow-emerald-500/15"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-zinc-900/90 border border-zinc-700/80 text-white px-6 py-3.5 rounded-xl font-semibold hover:border-emerald-400/60 hover:text-emerald-300 transition"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                View Resume
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-zinc-800/80">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white bg-zinc-900/60 border border-zinc-800 px-3.5 py-2 rounded-lg transition"
              >
                <FaGithub className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white bg-zinc-900/60 border border-zinc-800 px-3.5 py-2 rounded-lg transition"
              >
                <FaLinkedin className="w-4 h-4 text-sky-400" />
                LinkedIn
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white bg-zinc-900/60 border border-zinc-800 px-3.5 py-2 rounded-lg transition"
              >
                <SiLeetcode className="w-4 h-4 text-amber-400" />
                LeetCode (1,645)
              </a>
            </div>
          </div>

          {/* Right Profile Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-emerald-500/40 via-teal-400/20 to-cyan-500/40 blur-lg opacity-75 group-hover:opacity-100 transition duration-500" />
              <div className="relative bg-zinc-900/90 border border-zinc-800 p-3 rounded-3xl shadow-2xl">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-64 h-76 sm:w-80 sm:h-96 object-cover object-top rounded-2xl"
                />
                <div className="mt-3 px-2 py-1.5 flex items-center justify-between text-xs">
                  <span className="font-mono-code text-zinc-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    B.Tech AIML &apos;28
                  </span>
                  <span className="font-mono-code text-emerald-400 font-semibold">
                    CGPA 8.09
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Highlight Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-900/60 backdrop-blur-sm border border-zinc-800/90 rounded-2xl p-5 hover:border-emerald-500/40 transition"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {stat.value}
              </p>
              <p className="text-sm font-medium text-emerald-400 mt-1">
                {stat.label}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
