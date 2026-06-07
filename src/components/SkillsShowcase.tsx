"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code, Server, Database, Cloud, Brain, CheckCircle2 } from "lucide-react";

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    name: "Frontend Development",
    icon: <Code className="h-5 w-5" />,
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 95 },
      { name: "HTML5 & CSS3", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Shadcn UI", level: 90 },
      { name: "Radix UI", level: 85 },
      { name: "Redux Toolkit", level: 85 },
      { name: "Zustand", level: 90 },
      { name: "i18n Localization", level: 80 },
    ],
  },
  {
    id: "backend",
    name: "Backend Architecture",
    icon: <Server className="h-5 w-5" />,
    skills: [
      { name: "Node.js", level: 95 },
      { name: "Express.js", level: 95 },
      { name: "NestJS", level: 90 },
      { name: "REST APIs", level: 95 },
      { name: "GraphQL", level: 85 },
      { name: "Microservices", level: 85 },
      { name: "Modular Architecture", level: 90 },
      { name: "MVC Architecture", level: 90 },
    ],
  },
  {
    id: "database",
    name: "Databases & Caching",
    icon: <Database className="h-5 w-5" />,
    skills: [
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 90 },
      { name: "MySQL", level: 85 },
      { name: "Redis", level: 80 },
      { name: "Firebase", level: 85 },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    icon: <Cloud className="h-5 w-5" />,
    skills: [
      { name: "AWS", level: 85 },
      { name: "Docker", level: 85 },
      { name: "CI/CD Pipelines", level: 85 },
      { name: "GitHub Actions", level: 90 },
      { name: "GitLab CI", level: 80 },
      { name: "Serverless (Lambda)", level: 80 },
      { name: "GCP / Azure", level: 75 },
    ],
  },
  {
    id: "ai",
    name: "AI & Large Language Models",
    icon: <Brain className="h-5 w-5" />,
    skills: [
      { name: "Prompt Engineering", level: 95 },
      { name: "RAG Systems", level: 90 },
      { name: "Vector Databases (Pinecone/pgvector)", level: 85 },
      { name: "Embeddings Integration", level: 90 },
      { name: "Semantic Search", level: 85 },
      { name: "LLM Orchestration (LangChain)", level: 80 },
    ],
  },
];

export default function SkillsShowcase() {
  const [activeTab, setActiveTab] = useState<string>("frontend");

  const currentCategory = skillCategories.find((cat) => cat.id === activeTab) || skillCategories[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Category selector sidebar */}
      <div className="lg:col-span-4 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-none">
        {skillCategories.map((category) => {
          const isActive = activeTab === category.id;
          return (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                isActive
                  ? "bg-amber-accent/10 border border-amber-accent/30 text-honey shadow-[0_4px_20px_-4px_rgba(245,158,11,0.15)]"
                  : "border border-zinc-900 bg-zinc-950/40 text-zinc-400 hover:text-white hover:bg-zinc-900/40"
              }`}
            >
              <span className={isActive ? "text-honey" : "text-zinc-500"}>
                {category.icon}
              </span>
              <span>{category.name}</span>
              {isActive && (
                <motion.div
                  layoutId="activeCategoryDot"
                  className="hidden lg:block ml-auto h-2 w-2 rounded-full bg-honey"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Skills details card */}
      <div className="lg:col-span-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel rounded-2xl p-6 md:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-amber-accent/10 text-honey">
              {currentCategory.icon}
            </div>
            <h3 className="text-xl font-bold text-white">{currentCategory.name}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentCategory.skills.map((skill, index) => (
              <div key={skill.name} className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-semibold text-zinc-300 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-honey/80" />
                    {skill.name}
                  </span>
                  <span className="text-honey font-mono text-xs">{skill.level}%</span>
                </div>
                
                {/* Progress bar */}
                <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-gradient-to-r from-honey via-amber-accent to-orange-warm rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom text decorative code snippet */}
          <div className="mt-8 pt-6 border-t border-zinc-900/60 flex items-center justify-between text-xs text-zinc-500 font-mono">
            <span>// expert level stack implementation</span>
            <span>Prins Gajera v3.0</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
