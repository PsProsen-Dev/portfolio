"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Building2, Bot, MapPin, Calendar, Trophy } from "lucide-react";

const roles = [
  {
    icon: Code2,
    title: "Full-Stack Developer",
    desc: "Building performant web apps with Next.js 15, TypeScript, Tailwind CSS, and modern tooling. From pixel-perfect UIs to scalable backend APIs.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Building2,
    title: "WDM Founder",
    desc: "Founded We Digital Mitra — a digital marketing agency in Jalpaiguri, North Bengal offering SMM, Web Development, SEO, and Google/Facebook Ads.",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    icon: Bot,
    title: "AI Builder",
    desc: "Architect of Jarvis RTX⚡ — an always-on AI network running on OpenClaw, with WhatsApp sales agents, Telegram bots, and autonomous AI systems.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/20",
  },
];

const milestones = [
  { icon: Trophy, text: "First paid project: WordPress site for Hunger Restaurant (₹5,000)", year: "2024" },
  { icon: Building2, text: "Founded We Digital Mitra — digital marketing agency", year: "2024" },
  { icon: Bot, text: "Built Jarvis RTX⚡ AI network with OpenClaw orchestrator", year: "2025" },
  { icon: Code2, text: "13+ GitHub stars on openclaw-pocket-server", year: "2026" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-mono uppercase tracking-widest">About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Three Hats, One Vision
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            From a small town in Jalpaiguri to building AI systems — I wear three hats and I&apos;m proud of each one.
          </p>
        </motion.div>

        {/* Role cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {roles.map((role, i) => {
            const Icon = role.icon;
            return (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`glass rounded-2xl p-6 border ${role.bg} hover:scale-[1.02] transition-transform duration-200`}
              >
                <div className={`inline-flex p-3 rounded-xl ${role.bg} border mb-4`}>
                  <Icon className={role.color} size={22} />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{role.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{role.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass rounded-2xl p-8 border border-white/5 grid md:grid-cols-2 gap-8 items-start"
        >
          <div>
            <div className="flex items-center gap-2 text-indigo-400 text-sm font-mono mb-4">
              <MapPin size={14} />
              Panbari Bazar → Jalpaiguri → The World
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">My Story</h3>
            <p className="text-gray-400 leading-relaxed text-sm mb-4">
              Started from Panbari village, Jalpaiguri district. My first project was a ₹5,000 WordPress site for a local restaurant — Hunger Restaurant. That small win built everything.
            </p>
            <p className="text-gray-400 leading-relaxed text-sm mb-4">
              I founded We Digital Mitra to bring real digital marketing to local businesses in North Bengal who couldn&apos;t afford big-city agencies. Now we do SMM, web dev, SEO, and ads.
            </p>
            <p className="text-gray-400 leading-relaxed text-sm">
              Parallel to that, I&apos;ve been obsessed with AI — building Jarvis RTX⚡, an always-on AI network that runs autonomously from an Android phone server (OpenClaw).
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 text-gray-500 text-sm font-mono mb-6">
              <Calendar size={14} />
              Key Milestones
            </div>
            <div className="space-y-4">
              {milestones.map((m, i) => {
                const Icon = m.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="p-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 mt-0.5 shrink-0">
                      <Icon size={12} className="text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-300">{m.text}</p>
                      <span className="text-xs text-gray-600 font-mono">{m.year}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
