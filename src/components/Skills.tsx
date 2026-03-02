"use client";

import { motion } from "framer-motion";

type Skill = { name: string; level: "expert" | "strong" | "good"; emoji: string };

const categories: { label: string; color: string; glow: string; skills: Skill[] }[] = [
  { label: "Frontend", color: "border-blue-500/30 bg-blue-500/5", glow: "rgba(59,130,246,0.12)",
    skills: [ { name: "Next.js 15", level: "expert", emoji: "\u26a1" }, { name: "React 19", level: "expert", emoji: "\u269b\ufe0f" }, { name: "TypeScript", level: "strong", emoji: "\U0001f537" }, { name: "Tailwind CSS", level: "expert", emoji: "\U0001f3a8" }, { name: "Framer Motion", level: "strong", emoji: "\U0001f3ac" } ] },
  { label: "Backend & Infra", color: "border-purple-500/30 bg-purple-500/5", glow: "rgba(168,85,247,0.12)",
    skills: [ { name: "Node.js", level: "strong", emoji: "\U0001f7e2" }, { name: "Supabase", level: "strong", emoji: "\U0001f98b" }, { name: "Vercel", level: "expert", emoji: "\u25b2" }, { name: "Cloudflare", level: "good", emoji: "\u2601\ufe0f" }, { name: "GitHub", level: "expert", emoji: "\U0001f419" } ] },
  { label: "AI & Automation", color: "border-teal-500/30 bg-teal-500/5", glow: "rgba(20,184,166,0.12)",
    skills: [ { name: "OpenAI API", level: "strong", emoji: "\U0001f916" }, { name: "Telegram Bots", level: "expert", emoji: "\U0001f4e1" }, { name: "WhatsApp API", level: "strong", emoji: "\U0001f4ac" }, { name: "Composio", level: "strong", emoji: "\U0001f517" }, { name: "Midjourney", level: "good", emoji: "\U0001f3a8" } ] },
  { label: "Digital Marketing", color: "border-pink-500/30 bg-pink-500/5", glow: "rgba(236,72,153,0.12)",
    skills: [ { name: "Meta Ads", level: "strong", emoji: "\U0001f4e3" }, { name: "Google Ads", level: "good", emoji: "\U0001f50d" }, { name: "SEO", level: "strong", emoji: "\U0001f4c8" }, { name: "Social Media", level: "expert", emoji: "\U0001f680" }, { name: "Content Strategy", level: "strong", emoji: "\u270d\ufe0f" } ] },
];

const levelDot: Record<string,string> = { expert: "bg-emerald-400", strong: "bg-blue-400", good: "bg-gray-500" };
const levelLabel: Record<string,string> = { expert: "Expert", strong: "Strong", good: "Good" };

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
          <span className="inline-block text-teal-400 text-xs font-mono uppercase tracking-[0.2em] border border-teal-500/20 rounded-full px-3 py-1 mb-4">Tech Stack</span>
          <h2 className="text-4xl md:text-5xl font-extrabold">Skills & <span className="gradient-text">Tools</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-4">
          {categories.map((cat, ci) => (
            <motion.div key={cat.label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: ci * 0.08 }}
              className={`rounded-2xl p-5 border ${cat.color} relative overflow-hidden`} style={{ boxShadow: `inset 0 0 40px ${cat.glow}` }}>
              <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-4">{cat.label}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((sk) => (
                  <motion.span key={sk.name} whileHover={{ scale: 1.06, y: -2 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass text-sm font-medium text-gray-200 cursor-default select-none border border-white/05 hover:border-white/15 transition-colors">
                    <span>{sk.emoji}</span>{sk.name}
                    <span className={`inline-block w-1.5 h-1.5 rounded-full ${levelDot[sk.level]}`} title={levelLabel[sk.level]} />
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex justify-center gap-5 mt-6">
          {Object.entries(levelDot).map(([k, dot]) => (
            <span key={k} className="flex items-center gap-1.5 text-xs text-gray-600">
              <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />{levelLabel[k]}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
