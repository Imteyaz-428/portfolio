import { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, FileText, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { personalInfo } from "../data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-b from-zinc-900/90 to-zinc-900/40 border border-zinc-800 rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-48 bg-emerald-500/15 blur-3xl rounded-full" />

          <p className="font-mono-code text-emerald-400 text-xs uppercase tracking-widest mb-3">
            04. Get In Touch
          </p>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let&apos;s Build Something{" "}
            <span className="text-emerald-400">Impactful.</span>
          </h2>

          <p className="text-zinc-400 mt-5 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            I&apos;m currently open to Software Engineering and AI Engineering internships, full-time roles, and collaborative system-building opportunities.
          </p>

          {/* Direct Contact Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 bg-emerald-400 text-zinc-950 px-7 py-3.5 rounded-xl font-semibold hover:bg-emerald-300 transition shadow-lg shadow-emerald-500/15"
            >
              <Mail className="w-4 h-4" />
              Send an Email
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              onClick={handleCopyEmail}
              type="button"
              className="inline-flex items-center gap-2 bg-zinc-800/90 border border-zinc-700 text-zinc-200 px-5 py-3.5 rounded-xl text-sm font-medium hover:border-emerald-400/50 hover:text-white transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-zinc-400" />
                  {personalInfo.email}
                </>
              )}
            </button>
          </div>

          {/* Contact Metadata */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs sm:text-sm text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-emerald-400" />
              {personalInfo.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" />
              {personalInfo.location}
            </span>
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:underline"
            >
              <FileText className="w-4 h-4" />
              Download Resume (PDF)
            </a>
          </div>

          {/* Social Profiles */}
          <div className="flex flex-wrap justify-center gap-4 mt-10 pt-8 border-t border-zinc-800/80">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-950/70 border border-zinc-800 text-sm text-zinc-300 hover:text-white hover:border-emerald-400/50 transition"
            >
              <FaGithub className="w-4 h-4" />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-950/70 border border-zinc-800 text-sm text-zinc-300 hover:text-white hover:border-emerald-400/50 transition"
            >
              <FaLinkedin className="w-4 h-4 text-sky-400" />
              LinkedIn
            </a>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-950/70 border border-zinc-800 text-sm text-zinc-300 hover:text-white hover:border-emerald-400/50 transition"
            >
              <SiLeetcode className="w-4 h-4 text-amber-400" />
              LeetCode
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
