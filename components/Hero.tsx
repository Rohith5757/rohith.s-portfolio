"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Sparkles } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const entranceTransition = { type: "spring" as const, stiffness: 120, damping: 18 };
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <motion.section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#050505] text-[#F5F5F5] flex items-center"
    >
      {/* Subtle Background Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#6320EE]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[#F72585]/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-16 lg:px-8 lg:pt-32 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...entranceTransition, delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for AI &amp; Full-Stack Projects
            </motion.div>

            {/* Primary Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...entranceTransition, delay: 0.22 }}
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem] leading-[1.08]"
            >
              Building intelligent{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#F72585] to-[#FF7B00] bg-clip-text text-transparent">
                web &amp; AI products
              </span>{" "}
              that actually ship.
            </motion.h1>

            {/* Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...entranceTransition, delay: 0.34 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              Hi, I&apos;m <strong className="font-semibold text-zinc-100">Rohith</strong> — an MCA Data Science student and developer specializing in Python, machine learning, and modern Next.js applications.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...entranceTransition, delay: 0.46 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton className="inline-block">
                <Link
                  href="#projects"
                  className="btn-gradient-pill group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
                >
                  View Selected Work
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </MagneticButton>

              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
              >
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-6 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur-md transition-all hover:border-zinc-700 hover:bg-zinc-800/80 active:scale-[0.98]"
                >
                  <Mail className="h-4 w-4 text-zinc-400" />
                  Get in Touch
                </Link>
              </motion.div>
            </motion.div>

            {/* Subtle Proof / Location Strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                Bangalore, India
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-zinc-700 sm:inline-block" />
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#F72585]" />
                Python • Next.js • ML • FastAPI
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Card */}
          <motion.div
            style={{ scale: portraitScale, y: portraitY }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...entranceTransition, delay: 0.58 }}
              className="w-full max-w-[380px] lg:max-w-[420px]"
            >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full"
            >
              {/* Back Glow Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-[#6320EE]/35 via-transparent to-[#F72585]/25 blur-xl opacity-80"
              />

              {/* Portrait Container */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-zinc-800/90 bg-zinc-900/80 p-2 shadow-2xl backdrop-blur-sm">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-zinc-950">
                  <Image
                    src="/rohith-hero.png"
                    alt="Rohith — Developer & Data Science Student"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 420px"
                    className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                  {/* Bottom Gradient Vignette for seamless blending */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent"
                  />
                </div>

                {/* Floating Stat Chip */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 backdrop-blur-md">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                      Current Focus
                    </p>
                    <p className="text-sm font-medium text-white">
                      AI SaaS &amp; Data Science
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#6320EE]/20 px-2.5 py-1 text-xs font-semibold text-purple-200 border border-[#6320EE]/40">
                    2026
                  </div>
                </div>
              </div>
            </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
