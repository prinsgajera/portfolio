"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Cpu, ShieldAlert, Award } from "lucide-react";

export interface Project {
  title: string;
  description: string;
  url?: string;
  highlights: string[];
  techStack: string[];
  challengesSolved: string;
  architectureHighlights: string;
  colorGradient: string; // CSS gradient class
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 md:p-8"
    >
      {/* Decorative gradient glowing orb inside the card */}
      <div
        className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${project.colorGradient} opacity-5 blur-2xl pointer-events-none`}
      />

      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight hover:text-honey transition-colors">
              {project.title}
            </h3>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 mt-1 text-xs text-honey hover:text-amber-accent font-medium transition-colors"
              >
                <span>Visit Project</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              <span className="text-xs text-zinc-500 italic mt-1 block">
                Internal / Enterprise System
              </span>
            )}
          </div>
          <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${project.colorGradient}`} />
        </div>

        {/* Description */}
        <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
          {project.description}
        </p>

        {/* Highlights */}
        <div className="mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3">
            Key Accomplishments
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-honey" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Tags */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-800 bg-zinc-900/40 px-2.5 py-1 text-[10px] font-semibold text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Accordion trigger for Challenges & Architecture Details */}
      <div className="mt-auto border-t border-zinc-900/60 pt-4">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex w-full items-center justify-between text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
        >
          <span className="flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-honey" />
            {expanded ? "Hide Architecture & Challenges" : "View Architecture & Challenges"}
          </span>
          {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-4 pt-4 text-xs text-zinc-400 leading-relaxed border-t border-zinc-900/40 mt-3">
                <div>
                  <h5 className="font-bold text-zinc-300 uppercase tracking-wider text-[10px] mb-1 flex items-center gap-1">
                    <ShieldAlert className="h-3 w-3 text-amber-accent" />
                    Challenge Solved
                  </h5>
                  <p>{project.challengesSolved}</p>
                </div>
                <div>
                  <h5 className="font-bold text-zinc-300 uppercase tracking-wider text-[10px] mb-1 flex items-center gap-1">
                    <Award className="h-3 w-3 text-honey" />
                    Architecture Highlight
                  </h5>
                  <p>{project.architectureHighlights}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
