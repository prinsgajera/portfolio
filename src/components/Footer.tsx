"use client";

import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-zinc-900 bg-[#07070a]/90 py-12 px-4 md:px-8">
      {/* Glow effects */}
      <div className="absolute left-1/2 bottom-0 h-48 w-96 -translate-x-1/2 rounded-full bg-amber-accent/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-zinc-900">
          {/* Logo & Status */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href="#home" className="text-xl font-bold tracking-tight text-white">
              Prins<span className="text-amber-accent">.Gajera</span>
            </a>
            <div className="flex items-center gap-2 rounded-full border border-emerald-950 bg-emerald-950/20 px-3 py-1 text-xs font-medium text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for new opportunities
            </div>
          </div>

          {/* Quick links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          {/* Socials & Top Scroll */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
              aria-label="GitHub Profile"
            >
              <FaGithub className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:prins.gajera@example.com"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all"
              aria-label="Email Contact"
            >
              <Mail className="h-5 w-5" />
            </a>
            <button
              onClick={handleScrollToTop}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-amber-accent/20 bg-amber-accent/10 text-honey hover:bg-amber-accent hover:text-black transition-all"
              aria-label="Scroll to Top"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Bottom copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-zinc-500">
          <p>© {currentYear} Prins Gajera. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <a href="#terms" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
