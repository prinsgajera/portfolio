"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, Palette, Terminal, ShieldCheck, Rocket, Activity } from "lucide-react";

interface WorkflowStep {
  title: string;
  icon: React.ReactNode;
  desc: string;
  details: string;
}

const steps: WorkflowStep[] = [
  {
    title: "Idea & Discovery",
    icon: <Lightbulb className="h-6 w-6" />,
    desc: "Understanding product vision, goals, user flows, and technical scope.",
    details: "Analyzing user behavior, mapping user journeys, defining feature specs, assessing technical feasibility, and outlining milestones.",
  },
  {
    title: "System Design",
    icon: <Palette className="h-6 w-6" />,
    desc: "Architecting database schemas, API specs, cloud topology, and UI design systems.",
    details: "Designing modular API blueprints, wireframing dashboards, selecting matching database models, modeling microservices, and planning cloud infrastructure.",
  },
  {
    title: "Development",
    icon: <Terminal className="h-6 w-6" />,
    desc: "Writing production-grade frontend structures and scalable backend services.",
    details: "Developing clean, reusable components with React/Next.js, implementing robust backend routes with NestJS/Node.js, writing middleware, and integrating APIs.",
  },
  {
    title: "Testing & QA",
    icon: <ShieldCheck className="h-6 w-6" />,
    desc: "Conducting unit testing, integration tests, performance tuning, and security audits.",
    details: "Writing test suites, checking security headers, checking OAuth mechanisms, testing REST/GraphQL routes, and optimizing rendering speeds.",
  },
  {
    title: "CI/CD & Deployment",
    icon: <Rocket className="h-6 w-6" />,
    desc: "Automating builds and deploying securely to AWS / serverless environments.",
    details: "Configuring GitHub Actions, managing Docker containers, orchestrating serverless environments, securing credentials, and setting up CDN caching.",
  },
  {
    title: "Monitoring & Analytics",
    icon: <Activity className="h-6 w-6" />,
    desc: "Observing logs, performance metrics, errors, and scale indicators.",
    details: "Tracking uptime, setting up crash reports, observing database queries, analyzing user engagement metrics, and scheduling regular automated scale testing.",
  },
];

export default function WorkflowTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto loop through steps every 6 seconds unless user overrides by clicking
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col gap-10">
      {/* Horizontal Steps Panel (grid on larger screen, scroll on small) */}
      <div className="relative flex flex-col md:flex-row justify-between items-center gap-4 md:gap-2">
        {/* Connector Line behind steps (on desktop only) */}
        <div className="absolute left-8 right-8 top-[35%] -translate-y-1/2 h-[2px] bg-zinc-900 hidden md:block z-0">
          <motion.div
            className="h-full bg-gradient-to-r from-honey via-amber-accent to-orange-warm origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: (activeStep) / (steps.length - 1) }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>

        {steps.map((step, index) => {
          const isActive = activeStep === index;
          const isCompleted = index < activeStep;

          return (
            <button
              key={step.title}
              onClick={() => setActiveStep(index)}
              className="relative z-10 flex flex-col items-center gap-2 text-center group w-full md:w-auto"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-full border transition-all duration-300 ${isActive
                  ? "border-honey bg-zinc-950 text-honey shadow-[0_0_20px_rgba(245,158,11,0.25)] scale-110"
                  : isCompleted
                    ? "border-amber-accent/40 bg-zinc-900 text-amber-accent"
                    : "border-zinc-800 bg-zinc-950/80 text-zinc-500 group-hover:text-zinc-300 group-hover:border-zinc-700"
                  }`}
              >
                {step.icon}
              </div>
              <span
                className={`text-xs font-semibold tracking-tight transition-colors hidden md:block ${isActive ? "text-white" : "text-zinc-500 group-hover:text-zinc-400"
                  }`}
              >
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* active step content display */}
      <div className="relative min-h-[160px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="glass-panel rounded-2xl p-6 md:p-8 border border-zinc-900 bg-zinc-950/40 relative overflow-hidden"
          >
            {/* background pulse tag */}
            <div className="absolute right-6 top-6 text-[120px] font-bold text-zinc-900/10 font-mono select-none leading-none">
              0{activeStep + 1}
            </div>

            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-honey mb-1 block">
                Workflow Phase 0{activeStep + 1}
              </span>
              <h3 className="text-xl font-bold text-white mb-2">{steps[activeStep].title}</h3>
              <p className="text-sm text-zinc-300 mb-4 font-medium">
                {steps[activeStep].desc}
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed border-t border-zinc-900/60 pt-4">
                {steps[activeStep].details}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
