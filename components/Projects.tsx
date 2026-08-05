"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  X,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Reordered to put Greenhouse in the middle (Index 1) for visual centering of 3 items
const projects = [
  {
    title: "Intelligent Travel Planner",
    description:
      "AI Workflow Automation (Multi-Agent): Intent-routed multi-agent system with LangGraph that dispatches user queries to specialized agents (General QA, Hotel, Flight) via MCP servers and a streaming Gradio chat interface.",
    tags: ["Python", "FastAPI", "LangChain", "LangGraph", "MCP", "Gradio"],
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
    links: { demo: "#", github: "#" },
    hasCaseStudy: true,
    details: {
      headline: "✈️ What if your travel assistant actually understood you?",
      story: [
        "The Intelligent Travel Planner is a production-grade, multi-agent AI system designed to handle the full complexity of travel queries — from open-ended questions to hotel and flight bookings — all within a single, seamless chat interface.",
        "**The Problem with Single-Agent LLMs**",
        "Most AI chatbots route every query through one monolithic model. This creates bottlenecks, degrades accuracy, and makes it nearly impossible to swap out third-party services without breaking everything.",
        "We needed a smarter architecture.",
        "**Intent-Routed Multi-Agent Workflow**",
        "• Architected a LangGraph-powered workflow that classifies user intent and dispatches queries to the right specialist agent",
        "• General QA Agent — for open travel questions",
        "• Hotel Agent — for accommodation search and booking",
        "• Flight Agent — for route search and ticket availability",
        "This dramatically improved query accuracy and routing efficiency.",
        "**Decoupled via MCP (Model Context Protocol)**",
        "• Designed and deployed MCP servers that expose standardized tools to each agent",
        "• Agents never talk directly to third-party APIs — they go through MCP",
        "• This means new AI services can be plugged in without modifying agent logic",
        "**FastAPI as the Backbone**",
        "• Orchestrated all inter-agent communication and data processing through FastAPI",
        "• Enabled responsive, real-time async automation with minimal latency",
        "**Streaming Gradio Chat Interface**",
        "• Built a streaming Gradio UI with real-time agent-activity indicators",
        "• Users can see which agent is working — increasing transparency and trust",
        "**Graceful Degradation**",
        "✅ When third-party APIs fail, the system degrades gracefully — never a hard crash",
        "✅ Users always get a response, even during external service outages",
        "This project sits at the cutting edge of agentic AI — combining orchestration, protocol design, and resilient engineering into a real-world travel automation platform.",
      ],
      gallery: [
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
        "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&q=80",
      ],
    },
  },
  {
    title: "Voice & Face Controlled Browser",
    description:
      "University Final Year Project: A browser for differently-abled individuals using face detection for cursor control and voice commands.",
    tags: ["Python", "PyQt5", "OpenCV", "dlib", "Google Speech API"],
    image:
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80",
    links: { demo: "#", github: "#" },
  },
  {
    title: "Greenhouse Automation System",
    description:
      "Real-time IoT management platform to remotely monitor and control automated greenhouse systems using MQTT.",
    tags: ["Next.js", "TypeScript", "MQTT", "PostgreSQL", "Prisma"],
    image: "/greenhouse/project.jpeg",
    links: { demo: "#", github: "#" },
    hasCaseStudy: true,
    details: {
      headline: "🌱 Not every problem in Sri Lanka needs a mobile app.",
      story: [
        "When we started building our greenhouse automation system, we made a decision that surprised many people: **we didn’t go mobile-first.**",
        "And it was intentional.",
        "In Sri Lanka, most greenhouse owners and operators:",
        "• Earn an average income",
        "• Are comfortable using smartphones",
        "• Can install APKs and use apps",
        "• But often struggle with limited phone storage",
        "• Use many different Android or Apple brands, each with different performance levels",
        "A heavy mobile app sounds modern — but in reality, it can create friction: ❌ Storage issues ❌ Compatibility problems ❌ Update failures ❌ Higher support costs",
        "So instead of adding complexity, we removed it.",
        "We built our platform using **Next.js**, hosted on **Vercel**, with a web-first architecture.",
        "✅ No app installation",
        "✅ Works on any phone, any brand",
        "✅ Fast and lightweight, even on mid-range devices",
        "✅ Updates without user effort",
        "For users who still want an app-like experience, we support **Power Apps** — easy to install, minimal storage, simple configuration.",
        "This wasn’t just a technical choice. It was a **user-centered product decision**.",
        "Because good engineering isn’t about following trends — it’s about building solutions that actually fit the people using them.",
      ],
      gallery: [
        "/greenhouse/sysytem.jpeg",
        "/greenhouse/meproject.jpeg",
        "/greenhouse/meGreenhouse.jpeg",
        "/greenhouse/phone.jpeg",
      ],
    },
  },
  {
    title: "Athlete Mindset App",
    description:
      "A mobile app to help athletes manage Competitive State Anxiety (CSA) through personalized, personality-based coping strategies.",
    tags: [
      "Mobile App",
      "React Native",
      "Psychology",
      "Personalization",
      "Health Tech",
    ],
    image:
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    links: { demo: "#", github: "#" },
  },
  {
    title: "Saloon AI Automation",
    description:
      "Intelligent workflow automation for a beauty salon using n8n. Handles appointment scheduling, customer notifications, and inventory management via AI agents.",
    tags: ["n8n", "AI Agents", "Automation", "Google Calendar", "Webhooks"],
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
    links: { demo: "#", github: "#" },
  },
];

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0); // Start with Intelligent Travel Planner (Index 0)
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  // Auto-play for the modal gallery
  useEffect(() => {
    if (!selectedProject || !selectedProject.details) return;

    // Pause auto-play if the user is interacting
    const interval = setInterval(() => {
      setCurrentGalleryIndex(
        (prev) => (prev + 1) % selectedProject.details!.gallery.length
      );
    }, 5000); // Slowed down slightly to 5s

    return () => clearInterval(interval);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-24 bg-black overflow-hidden select-none"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-zinc-400 max-w-md">
              Swipe or click to explore the work.
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full border border-zinc-700 bg-zinc-900/50 hover:bg-primary hover:text-white hover:border-primary transition-all text-zinc-400"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full border border-zinc-700 bg-zinc-900/50 hover:bg-primary hover:text-white hover:border-primary transition-all text-zinc-400"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>

        <div className="relative h-[600px] flex items-center justify-center perspective-1000">
          {projects.map((project, index) => {
            // Calculate relative position with wrapping
            let position = index - currentIndex;
            if (projects.length === 3) {
              if (currentIndex === 0 && index === 2) position = -1;
              if (currentIndex === 2 && index === 0) position = 1;
            } else if (projects.length > 3) {
              // Logic for more items (like 4 now)
              if (position < -1) position += projects.length;
              if (position > 1) position -= projects.length;
            }

            const isActive = index === currentIndex;
            const isPrev = position === -1;
            const isNext = position === 1;
            const isVisible = isActive || isPrev || isNext;

            if (!isVisible && projects.length > 3) return null;

            return (
              <motion.div
                key={project.title}
                initial={false}
                animate={{
                  x: position * 105 + "%",
                  scale: isActive ? 1 : 0.85,
                  zIndex: isActive ? 10 : 5,
                  opacity: isActive ? 1 : 0.4,
                  rotateY: isActive ? 0 : position * -15,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                className={cn(
                  "absolute w-full md:w-[600px] aspect-[4/5] md:aspect-auto md:h-[500px] rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl origin-center cursor-grab active:cursor-grabbing",
                  isActive
                    ? "border-primary/50 shadow-primary/10"
                    : "grayscale-[50%]"
                )}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = offset.x;
                  if (swipe < -100) nextSlide();
                  else if (swipe > 100) prevSlide();
                }}
              >
                <div className="relative h-1/2 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent z-10 opacity-60" />
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    priority={isActive}
                  />

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="absolute top-4 right-4 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full z-20 shadow-lg"
                    >
                      Featured
                    </motion.div>
                  )}
                </div>

                <div className="h-1/2 p-8 flex flex-col justify-between bg-zinc-900/90 backdrop-blur-sm">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 line-clamp-2">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-sm md:text-base line-clamp-3 mb-6">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-black/50 border border-zinc-800 rounded text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Case Study Button */}
                  {isActive && project.hasCaseStudy && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      onClick={() => {
                        setSelectedProject(project);
                        setCurrentGalleryIndex(0);
                      }}
                      className="bg-primary hover:bg-emerald-600 text-white font-medium py-3 px-6 rounded-xl w-full flex items-center justify-center gap-2 transition-colors"
                    >
                      Read Case Study <ArrowUpRight className="w-5 h-5" />
                    </motion.button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detail Modal */}
        <AnimatePresence>
          {selectedProject && selectedProject.details && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-md overflow-y-auto"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ y: 50, scale: 0.95 }}
                animate={{ y: 0, scale: 1 }}
                exit={{ y: 50, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-6xl h-[90vh] bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/50 text-white hover:bg-primary transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="flex flex-col md:flex-row h-full overflow-hidden">
                  {/* Left: Content (Scrollable) */}
                  <div className="p-8 md:p-12 md:w-1/2 space-y-6 overflow-y-auto custom-scrollbar">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary">
                      {selectedProject.title}
                    </h2>
                    {selectedProject.details.headline && (
                      <h3 className="text-xl font-bold text-white leading-relaxed">
                        {selectedProject.details.headline}
                      </h3>
                    )}

                    <div className="space-y-4 text-zinc-300 leading-relaxed text-sm md:text-base pb-10">
                      {selectedProject.details.story.map((paragraph, i) => (
                        <p
                          key={i}
                          className={
                            paragraph.startsWith("•") ||
                            paragraph.startsWith("✅")
                              ? "font-medium text-white pl-4"
                              : ""
                          }
                        >
                          {paragraph.replace(
                            /\*\*(.*?)\*\*/g,
                            (match, p1) => p1
                          )}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Right: Gallery (Slidable Card Stack) */}
                  <div className="md:w-1/2 bg-zinc-900/30 p-4 md:p-8 flex flex-col justify-center bg-black/50 relative overflow-hidden">
                    {/* Floating Background Elements */}
                    <div className="absolute top-10 right-10 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
                    <div className="absolute bottom-10 left-10 w-64 h-64 bg-emerald-900/10 rounded-full blur-[100px]" />

                    <div className="relative w-full aspect-[4/3] md:aspect-video perspective-1000 flex items-center justify-center">
                      <AnimatePresence initial={false} mode="popLayout">
                        <motion.div
                          key={currentGalleryIndex}
                          initial={{
                            opacity: 0,
                            x: 100,
                            rotateY: -10,
                            scale: 0.9,
                          }}
                          animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                          exit={{
                            opacity: 0,
                            x: -100,
                            rotateY: 10,
                            scale: 0.9,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 200,
                            damping: 20,
                          }}
                          className="relative w-3/4 aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl cursor-grab active:cursor-grabbing hover:scale-105 transition-transform duration-500 z-10 bg-zinc-900"
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={1}
                          onDragEnd={(e, { offset, velocity }) => {
                            const swipe = offset.x;
                            if (swipe < -50) {
                              // Swipe Left -> Next
                              setCurrentGalleryIndex(
                                (prev) =>
                                  (prev + 1) %
                                  selectedProject!.details!.gallery.length
                              );
                            } else if (swipe > 50) {
                              // Swipe Right -> Prev
                              setCurrentGalleryIndex(
                                (prev) =>
                                  (prev -
                                    1 +
                                    selectedProject!.details!.gallery.length) %
                                  selectedProject!.details!.gallery.length
                              );
                            }
                          }}
                          onClick={() =>
                            setCurrentGalleryIndex(
                              (prev) =>
                                (prev + 1) %
                                selectedProject!.details!.gallery.length
                            )
                          }
                        >
                          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent z-20" />
                          <Image
                            src={
                              selectedProject.details.gallery[
                                currentGalleryIndex
                              ]
                            }
                            alt={`Gallery Card ${currentGalleryIndex + 1}`}
                            fill
                            className="object-cover pointer-events-none"
                          />
                          {/* Reflection/Shine effect */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-20" />
                        </motion.div>
                      </AnimatePresence>

                      {/* Background Stack Cards (Visual Only) */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 aspect-[4/3] rounded-2xl border border-zinc-800 bg-zinc-900/50 scale-95 -z-10 rotate-3 opacity-50 transition-all duration-500" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 aspect-[4/3] rounded-2xl border border-zinc-800 bg-zinc-900/30 scale-90 -z-20 -rotate-3 opacity-30 transition-all duration-500" />
                    </div>

                    <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
                      {selectedProject.details.gallery.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentGalleryIndex(idx)}
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-300",
                            idx === currentGalleryIndex
                              ? "bg-primary w-8"
                              : "bg-zinc-800 w-2 hover:bg-zinc-600"
                          )}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
