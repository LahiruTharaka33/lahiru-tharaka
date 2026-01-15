"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const experience = [
  {
    year: "Present",
    title: "Developer (Part-time)",
    company: "Corebitlabs",
    description: "Currently contributing as a part-time developer.",
    type: "work",
  },
  {
    year: "2025 - Present",
    title: "Software Engineer",
    company: "The Makers Global",
    description:
      "Working as a Software Engineer, contributing to global software solutions.",
    type: "work",
  },
  {
    year: "Jan 2023 - Jun 2025",
    title: "Software Engineer",
    company: "Sri Lanka Army",
    description:
      "Leveraged .NET expertise to develop critical projects enhancing operational efficiency. Collaborated with cross-functional teams to implement secure, robust mission-critical applications in a high-pressure military environment.",
    type: "work",
  },
  {
    year: "Jun 2022 - Jan 2023",
    title: "Software Engineer (Intern)",
    company: "COMPULIN",
    description:
      "Specialized in .NET technologies. Actively participated in the development and enhancement of .NET applications and gained hands-on experience in software development methodologies.",
    type: "work",
  },
  {
    year: "Jan 2019 - Dec 2022",
    title: "BSc (Hons) Information Technology",
    company: "General Sir John Kotelawala Defence University",
    description:
      "Graduated with Second Class. Specialized in Software Engineering. Capstone project: 'A Web Browser for Differently Abled People' (Grade A). Gained expertise in IoT, web development, and systems thinking.",
    type: "education",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Journey So Far
          </h2>
          <p className="text-zinc-400">My professional career and education.</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Experience Group */}
          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:flex items-start justify-between group">
                {/* Timeline Line (Desktop) */}
                <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-zinc-800 -translate-x-1/2 group-last:bottom-auto group-last:h-full"></div>

                {/* Dot */}
                <div className="absolute left-0 md:left-[50%] top-0 w-4 h-4 rounded-full border-2 border-primary bg-zinc-950 -translate-x-[5px] md:-translate-x-1/2 z-10 group-hover:bg-primary transition-colors" />

                {/* Left Side (Date) */}
                <div className="md:w-1/2 md:pr-12 md:text-right mb-2 md:mb-0">
                  <span className="text-primary font-mono text-sm">
                    {item.year}
                  </span>
                </div>

                {/* Right Side (Content) */}
                <div className="md:w-1/2 md:pl-12">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-zinc-500 text-sm mb-4 md:justify-start">
                    {item.type === "education" ? (
                      <GraduationCap className="w-4 h-4" />
                    ) : (
                      <Briefcase className="w-4 h-4" />
                    )}
                    <span>{item.company}</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
