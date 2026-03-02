"use client";

import { motion } from "framer-motion";
import { Code2, Building2, Bot, MapPin, Trophy, Zap, Star } from "lucide-react";

const roles = [
  { icon: Code2, title: "Full-Stack Dev", desc: "Next.js 15 \u00b7 TypeScript \u00b7 Tailwind \u00b7 Supabase \u00b7 Vercel. From pixel-perfect UIs to production APIs.", gradient: "from-blue-500/20 to-indigo-500/10", border: "border-blue-500/25", iconColor: "text-blue-400", glowColor: "rgba(59,130,246,0.15)" },
  { icon: Building2, title: "WDM Founder", desc: "Founded We Digital Mitra \u2014 digital marketing agency in North Bengal. SMM, Web Dev, SEO, Google & Meta Ads.", gradient: "from-purple-500/20 to-pink-500/10", border: "border-purple-500/25", iconColor: "text-purple-400", glowColor: "rgba(168,85,247,0.15)" },
  { icon: Bot, title: "AI Builder", desc: "Architect of Jarvis RTX\u26a1 \u2014 always-on AI network with OpenClaw orchestrator, WhatsApp agents & Telegram bots.", gradient: "from-teal-500/20 to-emerald-500/10", border: "border-teal-500/25", iconColor: "text-teal-400", glowColor: "rgba(20,184,166,0.15)" },
];

const timeline = [
  { icon: Trophy, text: "First paid project \u2014 WordPress for Hunger Restaurant", year: "2024", color: "text-yellow-400" },
  { icon: Building2, text: "Founded We Digital Mitra", year: "2024", color: "text-purple-400" },
  { icon: Zap, text: "Built Jarvis RTX\u26a1 AI network on OpenClaw", year: "2025", color: "text-blue-400" },
  { icon: Star, text: "openclaw-pocket-server hits 13+ GitHub stars", year: "2026", color: "text-green-400" },
];

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.55, delay, ease: [0.22,1,0.36,1] } });

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp()} className="text-center mb-14">
          <span className="inline-block text-indigo-400 text-xs font-mono uppercase tracking-[0.2em] border border-indigo-500/20 rounded-full px-3 py-1 mb-4">About Me</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-3">Three Hats, <span className="gradient-text">One Vision</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">From Panbari Bazar, Jalpaiguri \u2192 Building AI systems that run 24/7.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {roles.map((role, i) => {
            const Icon = role.icon;
            return (
              <motion.div key={role.title} {...fadeUp(i * 0.1)}
                className={`relative group rounded-2xl p-6 bg-gradient-to-br ${role.gradient} border ${role.border} overflow-hidden cursor-default transition-all duration-300 hover:-translate-y-1`}
                whileHover={{ boxShadow: `0 16px 40px ${role.glowColor}` }}>
                <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition-opacity" style={{ background: role.glowColor }} />
                <div className={`inline-flex p-2.5 rounded-xl glass mb-4 ${role.iconColor}`}><Icon size={20} /></div>
                <h3 className="text-lg font-bold mb-2">{role.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{role.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          <motion.div {...fadeUp(0.15)} className="md:col-span-3 rounded-2xl p-6 glass-strong border border-white/05 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/10 rounded-full blur-3xl" />
            <div className="flex items-center gap-2 mb-4"><MapPin size={14} className="text-indigo-400" /><span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">Origin Story</span></div>
            <p className="text-gray-300 leading-relaxed text-sm">Born in <span className="text-white font-semibold">Panbari Bazar, Jalpaiguri</span> \u2014 a small town in North Bengal with no CS culture. Taught myself to code, landed my first client (<span className="text-green-400">\u20b95,000</span> for a WordPress site), built a <span className="text-indigo-400">digital agency</span>, and ended up architecting an <span className="gradient-text font-semibold">always-on AI network</span> that runs 24/7 on a pocket server. Currently 24 and just getting started.</p>
          </motion.div>

          <motion.div {...fadeUp(0.25)} className="md:col-span-2 rounded-2xl p-6 glass-strong border border-white/05">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-5 block">Timeline</span>
            <div className="space-y-4">
              {timeline.map((item, i) => { const Icon = item.icon; return (
                <div key={i} className="flex gap-3 items-start">
                  <div className={`mt-0.5 shrink-0 ${item.color}`}><Icon size={13} /></div>
                  <div><p className="text-xs text-gray-300 leading-snug">{item.text}</p><span className="text-[10px] text-gray-600 font-mono">{item.year}</span></div>
                </div>
              ); })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
