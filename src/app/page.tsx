"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Terminal,
  Cpu,
  Globe,
  Database,
  Cloud,
  Brain,
  Mail,
  Check,
  ChevronLeft,
  ChevronRight,
  Calendar,
  User,
  Shield,
  Zap,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SkillsShowcase from "@/components/SkillsShowcase";
import ProjectCard, { Project } from "@/components/ProjectCard";
import WorkflowTimeline from "@/components/WorkflowTimeline";
import ContactForm from "@/components/ContactForm";

const typewriterRoles = [
  "Full Stack Developer",
  "Building Modern Web Applications",
  "Designing Scalable Backend Systems",
  "Creating AI Powered Experiences",
];

const featuredProjects: Project[] = [
  {
    title: "Stainless Bazaar",
    description: "Custom enterprise CRM handling ₹20+ crore monthly steel transactions.",
    url: "https://stagingevolve.stainlessbazaar.com",
    highlights: [
      "Built 20+ interactive business intelligence dashboards for admin, buyer, and seller roles.",
      "Engineered advanced real-time accounting and transactional reporting pipelines.",
      "Scaled database queries to handle large transaction volume and data exports smoothly.",
    ],
    techStack: ["Next.js", "Node.js", "Express", "PostgreSQL", "Redis", "Docker", "AWS"],
    challengesSolved: "Managing heavy concurrent write locks on orders and generating large real-time spreadsheets without server slowdown.",
    architectureHighlights: "Implemented a robust modular microservice architecture combined with Redis caching queues and PostgreSQL indexing tables.",
    colorGradient: "from-amber-500 to-amber-700",
  },
  {
    title: "Surefy.ai",
    description: "AI-driven Lead Management and dynamic team collaboration platform.",
    url: "https://surefy.ai",
    highlights: [
      "Designed full lead lifecycle tracking stages with automated assignment rules.",
      "Built interactive user performance and conversion analytics boards.",
      "Implemented live real-time notifications and shared team workspaces.",
    ],
    techStack: ["React", "NestJS", "MongoDB", "Socket.io", "Tailwind CSS", "AWS"],
    challengesSolved: "Handling real-time state synchronization across thousands of active clients simultaneously without high server latency.",
    architectureHighlights: "Utilized Socket.io Redis adapters and optimized MongoDB indexing strategies to keep query responses under 40ms.",
    colorGradient: "from-yellow-400 to-amber-600",
  },
  {
    title: "NexPost.ai",
    description: "AI social media content creation and scheduled template publishing engine.",
    url: "https://www.nexpost.ai",
    highlights: [
      "Integrated OpenAI LLMs for auto-generating social media captions, hashtags, and images.",
      "Built an intuitive drag-and-drop workflow scheduler and customizable template library.",
      "Developed secure third-party social auth integrations.",
    ],
    techStack: ["Next.js", "Node.js", "OpenAI API", "LangChain", "MongoDB", "Tailwind CSS"],
    challengesSolved: "Managing high-volume API rate limits and long response times from external LLM endpoints.",
    architectureHighlights: "Designed an asynchronous job processor queue using bullMQ and cached repetitive model prompts in Redis.",
    colorGradient: "from-orange-500 to-amber-600",
  },
  {
    title: "Edufleet Medical Consultancy",
    description: " NEET admission counselling support platform with college filtering and scholarship matching.",
    highlights: [
      "Developed a custom college search engine matching scores with historical cutoffs.",
      "Integrated dynamic scholarship profiles matching criteria rules.",
      "Configured high-speed push notifications notifying users of key updates.",
    ],
    techStack: ["React", "Node.js", "Express", "MongoDB", "Firebase Cloud Messaging"],
    challengesSolved: "Filtering hundreds of medical colleges and comparing individual scores against multiple criteria in real-time.",
    architectureHighlights: "Built a customized aggregate recommendation algorithm utilizing MongoDB's facet searches.",
    colorGradient: "from-amber-600 to-orange-600",
  },
  {
    title: "MESC",
    description: "Performance revamp and UI modernization for a media and entertainment skills platform.",
    url: "https://d3exsnoi1pgcy8.cloudfront.net",
    highlights: [
      "Refactored legacy UI components to Next.js, boosting responsiveness by 60%.",
      "Optimized assets and static resources for extreme performance on Cloudfront CDN.",
      "Re-engineered backend endpoints securing private data routes.",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "Cloudfront"],
    challengesSolved: "Reducing the heavy initial page load weight consisting of legacy media files.",
    architectureHighlights: "Implemented modern Next.js image optimization, progressive image loading, and aggressive edge cache controls.",
    colorGradient: "from-yellow-500 to-orange-500",
  },
  {
    title: "Relay Cargo",
    description: "Digital logistics and real-time cargo shipment tracking platform.",
    url: "https://relaycargo.in",
    highlights: [
      "Built real-time tracking boards showing cargo statuses on interactive maps.",
      "Integrated automated email/SMS status alert triggers.",
      "Engineered mobile-first interfaces optimized for truck dispatchers.",
    ],
    techStack: ["React.js", "Node.js", "PostgreSQL", "Google Maps API", "Docker"],
    challengesSolved: "Tracking active coordinates without overloading maps APIs and handling flaky mobile connections.",
    architectureHighlights: "Implemented coordinate polling throttles and local storage caches for offline dispatcher data storage.",
    colorGradient: "from-amber-500 to-yellow-600",
  },
  {
    title: "Bhavin Technolabs",
    description: "Modern, SEO-optimized agency portal delivering high load speeds.",
    url: "https://bhavintechnolabs.com",
    highlights: [
      "Designed and coded a fast corporate landing page using Next.js Static Site Generation.",
      "Achieved a perfect 100/100 Lighthouse score for performance, SEO, and accessibility.",
      "Integrated elegant, micro-animations keeping layout clean.",
    ],
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    challengesSolved: "Ensuring media assets don't impact Core Web Vitals while loading multiple animated sections.",
    architectureHighlights: "Utilized static optimization, inline critical CSS, and preloaded Google fonts.",
    colorGradient: "from-amber-400 to-amber-700",
  },
  {
    title: "Tracenac",
    description: "Secure asset management platform with deep role clearances and audits.",
    highlights: [
      "Built Role-Based Access Control (RBAC) supporting multi-company clearances.",
      "Created automated audit logs tracking item allocations and checks.",
      "Implemented secure JWT user authentication with token rotation.",
    ],
    techStack: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
    challengesSolved: "Designing an audit system that records changes securely without blocking main application writes.",
    architectureHighlights: "Designed non-blocking event emitters logging audits asynchronously to PostgreSQL partitions.",
    colorGradient: "from-orange-600 to-yellow-600",
  },
  {
    title: "Grabioz",
    description: "Fast multi-vendor e-commerce portal with custom checkout steps.",
    highlights: [
      "Built a custom checkout funnel supporting multiple split vendor distributions.",
      "Integrated Razorpay gateway with automatic payment callback validation.",
      "Optimized client bundling improving page interaction speeds.",
    ],
    techStack: ["React", "Redux Toolkit", "Node.js", "MongoDB", "Razorpay API"],
    challengesSolved: "Managing multi-vendor order splittings and handling server payment webhooks during user drop-offs.",
    architectureHighlights: "Implemented state-locking mechanisms in Redis to verify webhooks before completing transactions.",
    colorGradient: "from-amber-500 to-yellow-500",
  },
];

const services = [
  {
    title: "Full Stack Development",
    icon: <Globe className="h-6 w-6" />,
    desc: "End-to-end web apps with clean components, scalable states, and secure sessions.",
  },
  {
    title: "Backend Development",
    icon: <Terminal className="h-6 w-6" />,
    desc: "Robust API servers with NestJS/Node.js, customized databases, and solid validations.",
  },
  {
    title: "API Development",
    icon: <Cpu className="h-6 w-6" />,
    desc: "Designing developer-friendly REST & GraphQL APIs with complete docs and scopes.",
  },
  {
    title: "Microservices",
    icon: <Database className="h-6 w-6" />,
    desc: "Decoupled server nodes communicating via Redis, RabbitMQ queues, and API gateways.",
  },
  {
    title: "Cloud Deployment",
    icon: <Cloud className="h-6 w-6" />,
    desc: "Setting up auto-scaled environments on AWS using EC2, RDS, and S3 resources.",
  },
  {
    title: "DevOps Automation",
    icon: <Shield className="h-6 w-6" />,
    desc: "Configuring GitHub Actions pipelines for automated testing, linting, and build drops.",
  },
  {
    title: "AI Integration",
    icon: <Brain className="h-6 w-6" />,
    desc: "Adding LLM generation, embeddings, semantic searches, and vector storages to products.",
  },
  {
    title: "Technical Consulting",
    icon: <Zap className="h-6 w-6" />,
    desc: "Auditing database schemas, speeding up routes, and choosing standard frameworks.",
  },
];

const whyHireMe = [
  {
    title: "Pragmatic Problem Solver",
    desc: "I view code as a tool to solve business problems, not just write syntax. I optimize for outcomes.",
  },
  {
    title: "Scalable Architecture Expert",
    desc: "Experienced with microservices, Redis queues, and DB indexing ensuring apps handle high loads.",
  },
  {
    title: "Strong Communication",
    desc: "I work smoothly with developers, designers, and project stakeholders to align goals clearly.",
  },
  {
    title: "Fast Learner",
    desc: "I pick up new tools and concepts in days, adapting to your stack requirements instantly.",
  },
  {
    title: "Business-Oriented Thinking",
    desc: "I understand how features impact user acquisition, conversion, and overall product retention.",
  },
  {
    title: "Ownership Mindset",
    desc: "I take pride in my work. I lead features from requirement gather to deployment and fixes.",
  },
];

const testimonials = [
  {
    quote: "Prins built our CRM platform from scratch. It handles heavy operations without breaking. His backend skills are outstanding.",
    author: "Founder, Stainless Bazaar",
    role: "Steel B2B Marketplace",
  },
  {
    quote: "Prins designed our lead pipeline architecture. It is fast, scalable, and the socket notifications work instantly. Highly recommended.",
    author: "CTO, Surefy.ai",
    role: "Lead Management System",
  },
  {
    quote: "We needed complex AI workflows integrated into NexPost. Prins finished the OpenAI integrations perfectly. A highly talented engineer.",
    author: "Product Manager, NexPost.ai",
    role: "AI Social Platform",
  },
];

const blogPosts = [
  {
    title: "How We Optimized PostgreSQL Queries for ₹20+ Crore Monthly Transactions",
    excerpt: "Learn how we used partitioning, index tuning, and Redis queues to handle heavy transactions in a B2B CRM.",
    date: "May 14, 2026",
    readTime: "8 min read",
    tag: "Databases",
  },
  {
    title: "Structuring Microservices with NestJS: From Monolith to Scale",
    excerpt: "A step-by-step breakdown of decoupling a Node.js monolith into secure, fast microservices using Redis events.",
    date: "April 28, 2026",
    readTime: "6 min read",
    tag: "System Design",
  },
  {
    title: "Implementing RAG with Next.js 15, Pinecone, and OpenAI APIs",
    excerpt: "A guide on indexing PDFs, creating semantic embeddings, and retrieving responses inside Next.js routes.",
    date: "March 10, 2026",
    readTime: "10 min read",
    tag: "AI & LLM",
  },
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Typewriter switcher
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % typewriterRoles.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative w-full overflow-hidden">
      {/* Decorative Static Glows */}
      <div className="absolute top-[10%] left-[-10%] h-[500px] w-[500px] rounded-full static-glow z-0" />
      <div className="absolute top-[40%] right-[-10%] h-[600px] w-[600px] rounded-full static-glow z-0" />
      <div className="absolute bottom-[10%] left-[20%] h-[500px] w-[500px] rounded-full static-glow z-0" />

      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 md:px-8 z-10"
      >
        <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-accent/20 bg-amber-accent/5 px-3 py-1 text-xs font-semibold text-honey w-max"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Available for Hire</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-none"
            >
              Hi, I'm <span className="text-amber-gradient">Prins Gajera</span>
            </motion.h1>

            {/* Sliding Typewriter Text */}
            <div className="h-12 sm:h-16 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="text-lg sm:text-2xl md:text-3xl font-medium text-zinc-300"
                >
                  {typewriterRoles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-zinc-400 max-w-lg leading-relaxed"
            >
              I am a Senior Full Stack Developer with 3+ years of experience crafting high-performance
              web applications, secure backend microservices, and AI-driven features.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mt-2"
            >
              <a
                href="#projects"
                className="glow-button rounded-full bg-gradient-to-r from-honey via-amber-accent to-orange-warm px-6 py-3 text-sm font-bold text-black hover:shadow-lg hover:shadow-amber-500/10 active:scale-95 transition-all"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="glow-button rounded-full border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900/60 text-white px-6 py-3 text-sm font-bold active:scale-95 transition-all"
              >
                Contact Me
              </a>
              <a
                href="/Prins_Gajera_Resume.pdf"
                download
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors py-2"
              >
                <Download className="h-4 w-4" />
                <span>Resume PDF</span>
              </a>
            </motion.div>
          </div>

          {/* Code Visual Mockup (Linear/Vercel Aesthetic) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative w-full"
          >
            <div className="code-preview rounded-2xl p-5 border border-zinc-850 bg-zinc-950/90 relative overflow-hidden z-10">
              {/* Window controls */}
              <div className="flex items-center gap-1.5 pb-4 border-b border-zinc-900">
                <span className="h-3 w-3 rounded-full bg-red-500/30" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/30" />
                <span className="h-3 w-3 rounded-full bg-green-500/30" />
                <span className="text-[10px] text-zinc-600 font-mono ml-4">prins_controller.ts</span>
              </div>
              {/* Mock code block */}
              <pre className="text-xs text-zinc-400 overflow-x-auto pt-4 leading-relaxed font-mono">
                <code>
                  <span className="text-amber-accent">import</span> &#123; Controller, Post, Body &#125; <span className="text-amber-accent">from</span> <span className="text-emerald-500">"@nestjs/common"</span>;<br />
                  <span className="text-amber-accent">import</span> &#123; Developer &#125; <span className="text-amber-accent">from</span> <span className="text-emerald-500">"./prins"</span>;<br /><br />
                  @Controller(<span className="text-emerald-500">"developer"</span>)<br />
                  <span className="text-amber-accent">export class</span> PrinsController &#123;<br />
                  &nbsp;&nbsp;@Post(<span className="text-emerald-500">"skills/optimize"</span>)<br />
                  &nbsp;&nbsp;<span className="text-amber-accent">async</span> optimizeStack(@Body() data: any) &#123;<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-zinc-500">// Initialize Prins Gajera profile</span><br />
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-accent">const</span> prins = <span className="text-amber-accent">new</span> Developer(&#123;<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;experienceYears: <span className="text-honey">3</span>,<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;primaryFocus: <span className="text-emerald-500">"Scale & AI"</span>,<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;databases: [<span className="text-emerald-500">"Postgres"</span>, <span className="text-emerald-500">"Mongo"</span>],<br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&#125;);<br /><br />
                  &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-accent">return</span> prins.deployToProduction(data);<br />
                  &nbsp;&nbsp;&#125;<br />
                  &#125;
                </code>
              </pre>
            </div>
            {/* Tech badges floating */}
            <div className="absolute -left-6 -bottom-6 glass-panel p-3 rounded-xl flex items-center gap-2 border border-zinc-800 bg-zinc-950/80 z-20 shadow-lg animate-bounce duration-1000">
              <React.Fragment>
                <div className="p-1.5 rounded-lg bg-amber-accent/10 text-honey">
                  <Brain className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-bold tracking-tight text-white">AI Integrations</span>
              </React.Fragment>
            </div>
            <div className="absolute -right-4 -top-4 glass-panel p-3 rounded-xl flex items-center gap-2 border border-zinc-850 bg-zinc-950/80 z-20 shadow-lg animate-pulse">
              <React.Fragment>
                <div className="p-1.5 rounded-lg bg-amber-accent/10 text-honey">
                  <Cloud className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-bold tracking-tight text-white">AWS Architect</span>
              </React.Fragment>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10 bg-zinc-950/20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text story */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-honey">01. About Me</span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                I am a passionate Full Stack Developer who enjoys solving complex challenges, architecting robust backend databases, and building smooth interactive frontend systems. Over the past 3+ years, I have worked with multiple businesses to build and modernize their web assets, handling CRM implementations, automated lead lifecycle systems, and social content generators.
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                My approach is rooted in product engineering—writing clean, maintainable TypeScript code, setting up scalable microservice environments, and leveraging vector databases to construct intelligent AI solutions. I believe in taking ownership of products from discovery phase to server monitoring.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="glass-panel p-6 rounded-2xl border border-zinc-900 flex flex-col gap-2">
                <span className="text-3xl md:text-4xl font-bold text-honey font-mono">3+</span>
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Years Experience</span>
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-zinc-900 flex flex-col gap-2">
                <span className="text-3xl md:text-4xl font-bold text-honey font-mono">10+</span>
                <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Projects Shipped</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SKILLS SHOWCASE */}
      <section id="skills" className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 mb-12 text-center items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-honey">02. Stack Expertise</span>
            <h2 className="text-3xl font-bold tracking-tight text-white">Interactive Skills Directory</h2>
            <p className="text-sm text-zinc-400 max-w-md">
              A breakdown of languages, databases, server protocols, and AI pipelines that I build with daily.
            </p>
          </div>
          <SkillsShowcase />
        </div>
      </section>

      {/* 4. EXPERIENCE TIMELINE */}
      <section id="experience" className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10 bg-zinc-950/20">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-2 mb-12 text-center items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-honey">03. Career Timeline</span>
            <h2 className="text-3xl font-bold tracking-tight text-white">Professional Journey</h2>
          </div>

          <div className="relative border-l border-zinc-900 pl-6 space-y-12">
            {/* Role 1 */}
            <div className="relative">
              {/* dot */}
              <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border border-honey bg-[#0B0B0F]" />
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-bold font-mono text-honey">May 2025 - Present</span>
                <h3 className="text-lg font-bold text-white">Full Stack Developer</h3>
                <span className="text-zinc-400 font-thin text-sm">Karmaleen Technology</span>
                <p className="text-sm text-zinc-400 mt-2">
                  Led core architectures of multi-tenant CRM platforms, AI-generation dashboards, and logistics trackers. Coordinated developer workflow, database caching configurations, and containerized deployments on AWS.
                </p>
              </div>
            </div>

            {/* Role 2 */}
            <div className="relative">
              {/* dot */}
              <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border border-zinc-800 bg-[#0B0B0F]" />
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-bold font-mono text-zinc-500">February 2025 - May 2025</span>
                <h3 className="text-lg font-bold text-white">Full Stack Developer</h3>
                <span className="text-zinc-400 font-thin text-sm">XPcover Technologies</span>
                <p className="text-sm text-zinc-400 mt-2">
                  Built secure API routes, integrated Razorpay payment webhooks, coded search college aggregate match calculators, and optimized asset loading. Improved mobile rendering metrics substantially.
                </p>
              </div>
            </div>

            {/* Role 3 */}
            <div className="relative">
              {/* dot */}
              <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border border-zinc-800 bg-[#0B0B0F]" />
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-bold font-mono text-zinc-500">August 2024 - January 2025</span>
                <h3 className="text-lg font-bold text-white">Frontend Developer</h3>
                <span className="text-zinc-400 font-thin text-sm">Surefy.ai</span>
                <p className="text-sm text-zinc-400 mt-2">
                  Wrote semantic HTML, CSS, React templates, and basic express routes. Managed git branches, set up analytics scripts, and performed page optimization audits.
                </p>
              </div>
            </div>

            {/* Role 4 */}
            <div className="relative">
              {/* dot */}
              <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border border-zinc-800 bg-[#0B0B0F]" />
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-bold font-mono text-zinc-500">June 2023 - July 2024</span>
                <h3 className="text-lg font-bold text-white">Frontend Developer</h3>
                <span className="text-zinc-400 font-thin text-sm">Bhavin Technolabs</span>
                <p className="text-sm text-zinc-400 mt-2">
                  Wrote semantic HTML, CSS, React templates, and basic express routes. Managed git branches, set up analytics scripts, and performed page optimization audits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROJECTS */}
      <section id="projects" className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 mb-12 text-center items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-honey">04. Portfolio Projects</span>
            <h2 className="text-3xl font-bold tracking-tight text-white">Enterprise & Custom Products</h2>
            <p className="text-sm text-zinc-400 max-w-md">
              A selected showcase of projects built for steel CRMs, AI templates, admissions, and logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. SERVICES SECTION */}
      <section id="services" className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10 bg-zinc-950/20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 mb-12 text-center items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-honey">05. Scope of Services</span>
            <h2 className="text-3xl font-bold tracking-tight text-white">What I Deliver</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc) => (
              <div
                key={svc.title}
                className="glass-panel p-6 rounded-2xl border border-zinc-900 bg-zinc-950/40 hover:border-amber-accent/30 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-amber-accent/10 text-honey w-max mb-4">
                  {svc.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DEVELOPER WORKFLOW */}
      <section className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10 bg-zinc-950/20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 mb-12 text-center items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-honey">07. Process Pipeline</span>
            <h2 className="text-3xl font-bold tracking-tight text-white">Product Engineering Workflow</h2>
            <p className="text-sm text-zinc-400 max-w-md">
              From initial user flows to server tracking, I enforce quality checks at each delivery step.
            </p>
          </div>
          <WorkflowTimeline />
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-2 mb-12 text-center items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-honey">08. Client Feedback</span>
            <h2 className="text-3xl font-bold tracking-tight text-white">What People Say</h2>
          </div>

          <div className="relative glass-panel rounded-2xl p-8 md:p-12 border border-zinc-900 bg-zinc-950/40">
            {/* Quote marks */}
            <div className="absolute left-6 top-6 text-6xl text-zinc-900/40 font-serif leading-none select-none">
              “
            </div>

            <div className="min-h-[120px] relative z-10 flex flex-col justify-center">
              <p className="text-base md:text-lg text-zinc-200 italic leading-relaxed mb-6">
                {testimonials[activeTestimonial].quote}
              </p>
              <div>
                <h4 className="text-sm font-bold text-white">{testimonials[activeTestimonial].author}</h4>
                <p className="text-xs text-honey font-semibold">{testimonials[activeTestimonial].role}</p>
              </div>
            </div>

            {/* Slider Controls */}
            <div className="absolute right-6 bottom-6 flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. BLOG TEASER */}
      <section id="blog" className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10 bg-zinc-950/20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-2 mb-12 text-center items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-honey">09. Technical Insights</span>
            <h2 className="text-3xl font-bold tracking-tight text-white">Articles & System Guides</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.title}
                className="glass-panel rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 mb-4 font-semibold">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-accent/10 text-honey font-mono text-[10px]">
                      {post.tag}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-3 leading-snug hover:text-honey transition-colors">
                    <a href="#blog-post">{post.title}</a>
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">{post.excerpt}</p>
                </div>
                <div className="border-t border-zinc-900/40 pt-4 flex items-center justify-between text-[10px] text-zinc-500 font-bold uppercase">
                  <span>{post.readTime}</span>
                  <a href="#blog-post" className="flex items-center gap-0.5 text-honey hover:text-white transition-colors">
                    Read Article <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONTACT SECTION */}
      <section id="contact" className="relative py-24 px-4 md:px-8 border-t border-zinc-950/80 z-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Details */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-honey">10. Contact Details</span>
                <h2 className="text-3xl font-bold tracking-tight text-white">Let's Build Something Exceptional</h2>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                If you are looking to build a secure backend platform, add automated AI capabilities to your SaaS, scale database throughput, or deploy server architectures on AWS, feel free to drop a message.
              </p>

              <div className="flex flex-col gap-4 mt-4 text-sm text-zinc-300">
                <div className="flex items-center gap-3">
                  <Mail className="h-4.5 w-4.5 text-honey" />
                  <span>prinsgajera53@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaLinkedin className="h-4.5 w-4.5 text-honey" />
                  <a href="https://linkedin.com" className="hover:underline">linkedin.com/in/prins-gajera</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaGithub className="h-4.5 w-4.5 text-honey" />
                  <a href="https://github.com" className="hover:underline">github.com/prinsgajera</a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-6 md:p-8 rounded-2xl border border-zinc-900 bg-zinc-950/40">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
