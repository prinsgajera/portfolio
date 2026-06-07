"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimatedHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export default function AnimatedHeading({
  title,
  subtitle,
  align = "left",
  className = "",
}: AnimatedHeadingProps) {
  const words = title.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.2,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const alignmentClass =
    align === "center" ? "text-center justify-center" : align === "right" ? "text-right justify-end" : "text-left justify-start";

  return (
    <div className={`flex flex-col gap-2 ${alignmentClass} ${className}`}>
      {subtitle && (
        <motion.p
          variants={subtitleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-xs font-bold uppercase tracking-[0.2em] text-honey"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-wrap text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
      >
        {words.map((word, idx) => (
          <span key={idx} className="relative inline-flex overflow-hidden mr-[0.25em] pb-1">
            <motion.span variants={wordVariants} className="inline-block">
              {word}
            </motion.span>
          </span>
        ))}
      </motion.h2>
    </div>
  );
}
