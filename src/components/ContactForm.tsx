"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const triggerConfetti = () => {
    // Blast 1
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FBBF24", "#F59E0B", "#D97706", "#FFFFFF"],
    });

    // Blast 2 after delay
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#FBBF24", "#F59E0B", "#FFFFFF"],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#FBBF24", "#F59E0B", "#FFFFFF"],
      });
    }, 250);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill out all required fields.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    // Mock API call to simulate network delay
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setIsSubmitted(true);
      triggerConfetti();
    } catch {
      setIsSubmitting(false);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-6"
          >
            {error && (
              <div className="rounded-lg border border-red-900/30 bg-red-950/20 p-4 text-xs font-semibold text-red-400">
                {error}
              </div>
            )}

            {/* Name Input */}
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder=" "
                className="peer w-full rounded-lg border border-zinc-850 bg-zinc-950/50 p-4 text-sm text-white placeholder-transparent focus:border-honey focus:outline-none focus:ring-1 focus:ring-honey transition-colors"
              />
              <label
                htmlFor="name"
                className="absolute left-4 top-4 text-sm text-zinc-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-honey peer-[&:not(:placeholder-shown)]:top-1 peer-[&:not(:placeholder-shown)]:text-xs"
              >
                Name *
              </label>
            </div>

            {/* Email Input */}
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder=" "
                className="peer w-full rounded-lg border border-zinc-850 bg-zinc-950/50 p-4 text-sm text-white placeholder-transparent focus:border-honey focus:outline-none focus:ring-1 focus:ring-honey transition-colors"
              />
              <label
                htmlFor="email"
                className="absolute left-4 top-4 text-sm text-zinc-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-honey peer-[&:not(:placeholder-shown)]:top-1 peer-[&:not(:placeholder-shown)]:text-xs"
              >
                Email Address *
              </label>
            </div>

            {/* Subject Input */}
            <div className="relative">
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder=" "
                className="peer w-full rounded-lg border border-zinc-850 bg-zinc-950/50 p-4 text-sm text-white placeholder-transparent focus:border-honey focus:outline-none focus:ring-1 focus:ring-honey transition-colors"
              />
              <label
                htmlFor="subject"
                className="absolute left-4 top-4 text-sm text-zinc-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-honey peer-[&:not(:placeholder-shown)]:top-1 peer-[&:not(:placeholder-shown)]:text-xs"
              >
                Subject
              </label>
            </div>

            {/* Message Input */}
            <div className="relative">
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder=" "
                className="peer w-full rounded-lg border border-zinc-850 bg-zinc-950/50 p-4 text-sm text-white placeholder-transparent focus:border-honey focus:outline-none focus:ring-1 focus:ring-honey transition-colors resize-none"
              />
              <label
                htmlFor="message"
                className="absolute left-4 top-4 text-sm text-zinc-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-1 peer-focus:text-xs peer-focus:text-honey peer-[&:not(:placeholder-shown)]:top-1 peer-[&:not(:placeholder-shown)]:text-xs"
              >
                Your Message *
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-honey via-amber-accent to-orange-warm p-4 text-sm font-bold text-black hover:shadow-lg hover:shadow-amber-500/10 active:scale-98 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-black" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 text-black" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success-message"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center text-center p-8 border border-amber-accent/20 bg-amber-accent/5 rounded-2xl gap-4"
          >
            <div className="p-4 rounded-full bg-amber-accent/10 text-honey">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="text-xl font-bold text-white">Message Sent Successfully!</h3>
            <p className="text-sm text-zinc-400 max-w-sm">
              Thank you for reaching out, Prins. He will review your request and get back to you as soon as possible.
            </p>
            <button
              onClick={() => {
                setFormData({ name: "", email: "", subject: "", message: "" });
                setIsSubmitted(false);
              }}
              className="mt-4 border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800 text-zinc-300 text-xs font-semibold px-4 py-2 rounded-full transition-all"
            >
              Send Another Message
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
