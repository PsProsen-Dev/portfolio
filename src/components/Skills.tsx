"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    category: "Frontend",
    color: "bg-blue-500",
    skills: [
      { name: "Next.js 15",   level: 90 },
      { name: "React 19",     level: 90 },
      { name: "TypeScript",   level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Framer Motion",level: 78 },
    ],
  },
  {
    category: "Backend & Infra",
    color: "bg-purple-500",
    skills: [
      { name: "Node.js",    level: 80 },
      { name: "Supabase",   level: 82 },
      { name: "Vercel",     level: 88 },
      { name: "Cloudflare", level: 75 },
      { name: "GitHub",     level: 90 },
    ],
  },
  {
    category: "AI & Automation",
    color: "bg-indigo-500",
    skills: [
      { name: "OpenAI API",   level: 85 },
      { name: "Telegram Bots",level: 88 },
      { name: "WhatsApp API", level: 80 },
      { name: "Composio",     level: 78 },
      { name: "Midjourney",   level: 75 },
    ],
  },
  {
    category: "Digital Marketing",
    color: "bg-pink-500",
    skills: [
      { name: "Meta Ads",        level: 82 },
      { name: "Google Ads",      level: 78 },
      { name: "SEO",             level: 80 },
      { name: "Social Media",    level: 88 },
      { name: "Content Strategy",level: 82 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="py-28 px-6 relative">
      {/* subtle glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-mono uppercase tracking-widest">Tech Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">Skills & Tools</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="glass rounded-2xl p-6 border border-white/5"
            >
              <h3 className="text-sm font-mono uppercase tracking-widest text-gray-500 mb-5">
                {group.category}
              </h3>
              <div className="space-y-4">
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-gray-300">{skill.name}</span>
                      <span className="text-xs text-gray-600 font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 0.8, delay: gi * 0.1 + si * 0.06, ease: "easeOut" }}
                        className={`h-full ${group.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
