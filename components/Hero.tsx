"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Download } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[120px] opacity-30" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-primary/10 rounded-full blur-[120px] opacity-20" />
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 order-2 lg:order-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for work
          </motion.div>

          <div className="space-y-2">
            <h2 className="text-zinc-400 text-xl md:text-2xl font-medium">
              Hello, I&apos;m Lahiru Tharaka
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              Full-Stack <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300">
                Intelligent
              </span>{" "}
              Systems.
            </h1>
          </div>

          <p className="text-zinc-400 text-lg md:text-xl max-w-xl leading-relaxed">
            I&apos;m a Software Engineer building production-ready web apps and{" "}
            <span className="text-primary/90">
              AI-powered automation systems
            </span>
            . Specializing in Next.js, AI Agents (LangGraph/RAG), and connecting
            intelligent workflows with real-world operations.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="#projects"
              className="px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-emerald-600 transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
            >
              View Work <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              className="px-8 py-4 rounded-full border border-zinc-700 text-white font-medium hover:bg-zinc-800 transition-colors flex items-center gap-2"
            >
              Resume <Download className="w-4 h-4" />
            </a>
          </div>

          <div className="flex items-center gap-6 pt-8 border-t border-zinc-800">
            <a
              href="https://github.com/LahiruTharaka33"
              target="_blank"
              className="text-zinc-500 hover:text-primary transition-colors"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/lahiru-tharaka-423404375/"
              target="_blank"
              className="text-zinc-500 hover:text-primary transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:dslahirutharaka33@gmail.com"
              className="text-zinc-500 hover:text-primary transition-colors"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        {/* Profile Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-[350px] h-[450px] md:w-[400px] md:h-[500px]">
            {/* Abstract shape backdrop */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-emerald-900/20 rounded-[2rem] rotate-6 blur-lg" />

            {/* Image Container */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500 z-10 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
              <Image
                src="/greenhouse/myself.jpeg"
                alt="Lahiru Tharaka"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />

              {/* Floating Info Card */}
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-3">
                <div className="inline-block px-3 py-1 rounded-lg bg-black/60 backdrop-blur border border-white/10 text-xs font-mono text-primary mb-1">
                  Software Engineer
                </div>
                <p className="text-sm text-zinc-300 line-clamp-3">
                  Working at the intersection of full-stack dev and AI
                  automation.
                </p>
              </div>
            </div>

            {/* Floating Tech Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-4 top-10 z-30"
            >
              <div className="px-4 py-2 rounded-xl bg-zinc-900/90 backdrop-blur border border-primary/30 shadow-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold text-white">AI Agents</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -left-8 bottom-20 z-30"
            >
              <div className="px-4 py-2 rounded-xl bg-zinc-900/90 backdrop-blur border border-zinc-700 shadow-xl">
                <span className="text-xs font-bold text-zinc-300">
                  Next.js & n8n
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
