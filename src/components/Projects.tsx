"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Star, Lock } from "lucide-react";

const projects = [
  { title: "OpenClaw Pocket Server", desc: "Turn any Android phone into a 24/7 AI server \u2014 one command, zero hassle. No proot, no Ubuntu, pure Termux. Powers the Jarvis RTX\u26a1 network.", tags: ["Shell","Termux","AI","Self-Hosted"], stars: 13, github: "https://github.com/PsProsen-Dev/openclaw-pocket-server", live: null, badge: "\u2b50 Featured", badgeColor: "bg-yellow-500/15 text-yellow-400 border-yellow-500/25", glow: "rgba(99,102,241,0.2)", border: "border-indigo-500/30" },
  { title: "Jarvis RTX\u26a1 AI Network", desc: "Always-on autonomous AI with WhatsApp Sales Agent for WDM, Telegram command orchestrator, and SureThing AI execution engine. Runs 24/7 on OpenClaw.", tags: ["Next.js","Telegram Bot","WhatsApp API","AI"], stars: null, github: null, live: null, badge: "\u26a1 Private", badgeColor: "bg-purple-500/15 text-purple-400 border-purple-500/25", glow: "rgba(168,85,247,0.15)", border: "border-purple-500/25" },
  { title: "We Digital Mitra", desc: "Digital marketing agency \u2014 SMM, Web Development, SEO, Meta & Google Ads for local businesses in North Bengal.", tags: ["WordPress","SEO","Meta Ads","Agency"], stars: null, github: null, live: "https://wedigitalmitra.com", badge: "\U0001f3e2 Agency", badgeColor: "bg-blue-500/15 text-blue-400 border-blue-500/25", glow: "rgba(59,130,246,0.15)", border: "border-blue-500/25" },
  { title: "Restaurant POS System", desc: "Full-featured restaurant Point of Sale \u2014 order management, menu customization, table tracking, and billing. Built with Next.js 15.", tags: ["Next.js 15","TypeScript","Tailwind","POS"], stars: null, github: "https://github.com/PsProsen-Dev/v0-restaurant-pos", live: null, badge: "\U0001f37d\ufe0f App", badgeColor: "bg-amber-500/15 text-amber-400 border-amber-500/25", glow: "rgba(245,158,11,0.12)", border: "border-amber-500/25" },
  { title: "TSC QR Reward System", desc: "QR-code customer loyalty system. Scan, earn points, redeem rewards. Built for local businesses in Jalpaiguri.", tags: ["HTML","CSS","JavaScript","QR"], stars: 1, github: "https://github.com/PsProsen-Dev/TSC-QR-Reward-System", live: "https://psprosen-dev.github.io/TSC-QR-Reward-System/", badge: "\U0001f517 Live", badgeColor: "bg-green-500/15 text-green-400 border-green-500/25", glow: "rgba(34,197,94,0.12)", border: "border-green-500/25" },
  { title: "psprosen.me Blog", desc: "Hinglish tech blog \u2014 translating Lorant One's learning-philosophy essays + personal origin story. Developer credibility content.", tags: ["Next.js","MDX","Blog","Hinglish"], stars: null, github: null, live: "https://psprosen.me", badge: "\u270d\ufe0f Blog", badgeColor: "bg-pink-500/15 text-pink-400 border-pink-500/25", glow: "rgba(236,72,153,0.12)", border: "border-pink-500/25" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
          <span className="inline-block text-pink-400 text-xs font-mono uppercase tracking-[0.2em] border border-pink-500/20 rounded-full px-3 py-1 mb-4">Work</span>
          <h2 className="text-4xl md:text-5xl font-extrabold">What I&apos;ve <span className="gradient-text-warm">Built</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: i * 0.07 }}
              whileHover={{ y: -4, boxShadow: `0 20px 50px ${p.glow}` }}
              className={`group relative rounded-2xl p-5 glass-strong border ${p.border} flex flex-col transition-all duration-300`}>
              <div className="flex items-start justify-between mb-3">
                <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-medium ${p.badgeColor}`}>{p.badge}</span>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {p.stars !== null && <span className="flex items-center gap-1 text-xs text-yellow-400"><Star size={11} fill="currentColor" /> {p.stars}</span>}
                  {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><Github size={15} /></a>}
                  {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><ExternalLink size={15} /></a>}
                  {!p.github && !p.live && <span className="text-gray-600"><Lock size={13} /></span>}
                </div>
              </div>
              <h3 className="font-bold text-base mb-2 leading-snug">{p.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.tags.map((t) => <span key={t} className="text-xs px-2 py-0.5 rounded-md bg-white/[0.04] text-gray-500 border border-white/[0.05]">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
