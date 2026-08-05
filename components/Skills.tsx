"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Languages",
    icon: "{ }",
    color: "from-violet-500 to-purple-600",
    border: "hover:border-violet-500/40",
    accent: "bg-violet-500",
    items: ["Python", "JavaScript", "TypeScript", "C#"],
  },
  {
    category: "AI / ML",
    icon: "🤖",
    color: "from-emerald-400 to-teal-500",
    border: "hover:border-emerald-500/40",
    accent: "bg-emerald-500",
    items: [
      "Generative AI",
      "Agentic AI",
      "Multi-Agent Systems",
      "AI Agents",
      "LLMs",
      "MCP",
      "Prompt Engineering",
      "LLM Evaluation",
      "AI Service Integration",
      "Data Preparation",
    ],
  },
  {
    category: "Frameworks",
    icon: "⚙️",
    color: "from-sky-400 to-blue-500",
    border: "hover:border-sky-500/40",
    accent: "bg-sky-500",
    items: [
      "React.js",
      "Next.js",
      "LangChain",
      "LangGraph",
      "FastAPI",
      ".NET",
      "Node.js",
      "Prisma ORM",
      "NextAuth.js",
      "Tailwind CSS",
    ],
  },
  {
    category: "Automation & Workflow",
    icon: "⚡",
    color: "from-amber-400 to-orange-500",
    border: "hover:border-amber-500/40",
    accent: "bg-amber-500",
    items: [
      "n8n",
      "Make",
      "Google ADK",
      "Webhooks",
      "API Integrations",
    ],
  },
  {
    category: "Databases",
    icon: "🗄️",
    color: "from-rose-400 to-pink-500",
    border: "hover:border-rose-500/40",
    accent: "bg-rose-500",
    items: ["PostgreSQL", "Relational Databases", "Vector Databases"],
  },
  {
    category: "Cloud",
    icon: "☁️",
    color: "from-cyan-400 to-sky-500",
    border: "hover:border-cyan-500/40",
    accent: "bg-cyan-500",
    items: ["GCP", "Vercel"],
  },
  {
    category: "Tools & DevOps",
    icon: "🛠️",
    color: "from-lime-400 to-green-500",
    border: "hover:border-lime-500/40",
    accent: "bg-lime-500",
    items: [
      "Git",
      "Docker",
      "CI/CD Pipelines",
      "Containerization",
      "MQTT",
      "Google Calendar API",
      "UploadThing",
      "PayHere",
    ],
  },
  {
    category: "Other",
    icon: "🔗",
    color: "from-zinc-400 to-slate-500",
    border: "hover:border-zinc-500/40",
    accent: "bg-zinc-400",
    items: [
      "RESTful API Design",
      "Microservices Architecture",
      "Auth (JWT, RBAC)",
      "Testing & Documentation",
      "Code Reviews",
      "Debugging",
      "IoT",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-zinc-950/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500 mb-4">
            Technical Arsenal
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Tools and technologies I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              viewport={{ once: true }}
              className={`bg-black/40 border border-zinc-800 rounded-2xl p-6 ${group.border} transition-all duration-300 group hover:bg-black/60 hover:shadow-lg`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-1.5 h-8 rounded-full bg-gradient-to-b ${group.color} group-hover:h-10 transition-all duration-300`}
                />
                <div>
                  <span className="text-lg leading-none">{group.icon}</span>
                  <h3 className="text-sm font-semibold text-white mt-0.5">
                    {group.category}
                  </h3>
                </div>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.07 + i * 0.03, duration: 0.3 }}
                    viewport={{ once: true }}
                    className="px-2.5 py-1 text-xs bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-lg group-hover:border-zinc-700 group-hover:text-white transition-all cursor-default hover:bg-zinc-800"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
