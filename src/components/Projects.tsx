"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Star } from "lucide-react";

const projects = [
  {
    title: "OpenClaw Pocket Server",
    desc: "Turn any Android phone into a 24/7 AI server — one command, zero hassle. No proot, no Ubuntu, pure Termux. Powers the Jarvis RTX⚡ network.",
    tags: ["Shell", "Termux", "AI", "Self-Hosted"],
    stars: 13,
    github: "https://github.com/PsProsen-Dev/openclaw-pocket-server",
    live: null,
    highlight: true,
    color: "border-indigo-500/30 hover:border-indigo-500/60",
    badge: "🌟 Featured",
  },
  {
    title: "Jarvis RTX⚡ AI Network",
    desc: "Always-on autonomous AI system with WhatsApp Sales Agent for WDM, Telegram command orchestrator, and SureThing AI execution engine. Runs 24/7 on OpenClaw.",
    tags: ["Next.js", "Telegram Bot", "WhatsApp API", "AI"],
    stars: null,
    github: null,
    live: null,
    highlight: false,
    color: "border-purple-500/30 hover:border-purple-500/60",
    badge: "⚡ Private",
  },
  {
    title: "We Digital Mitra",
    desc: "Digital marketing agency website for WDM — SMM, Web Development, SEO, and Meta/Google Ads for local businesses in North Bengal.",
    tags: ["WordPress", "Digital Marketing", "SEO", "Ads"],
    stars: null,
    github: null,
    live: "https://wedigitalmitra.com",
    highlight: false,
    color: "border-blue-500/30 hover:border-blue-500/60",
    badge: "🏢 Agency",
  },
  {
    title: "TSC QR Reward System",
    desc: "QR-code based customer reward and loyalty system. Scan, earn points, redeem rewards. Built for local businesses.",
    tags: ["HTML", "CSS", "JavaScript", "QR"],
    stars: 1,
    github: "https://github.com/PsProsen-Dev/TSC-QR-Reward-System",
    live: "https://psprosen-dev.github.io/TSC-QR-Reward-System/",
    highlight: false,
    color: "border-green-500/30 hover:border-green-500/60",
    badge: "🔗 Live",
  },
  {
    title: "Restaurant POS System",
    desc: "Full-featured restaurant Point of Sale system with order management, menu customization, table tracking, and billing. Built with Next.js 15.",
    tags: ["Next.js 15", "TypeScript", "Tailwind", "POS"],
    stars: null,
    github: "https://github.com/PsProsen-Dev/v0-restaurant-pos",
    live: null,
    highlight: false,
    color: "border-amber-500/30 hover:border-amber-500/60",
    badge: "🍽️ App",
  },
  {
    title: "psprosen.me Blog",
    desc: "Personal blog with Hinglish essays — translating Lorant One's learning-philosophy content + personal tech origin stories. Built for developer credibility.",
    tags: ["Next.js", "MDX", "Blog", "Hinglish"],
    stars: null,
    github: null,
    live: "https://psprosen.me",
    highlight: false,
    color: "border-pink-500/30 hover:border-pink-500/60",
    badge: "✍️ Blog",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-mono uppercase tracking-widest">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">Things I&apos;ve Built</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            From AI systems to agency tools — here&apos;s what I&apos;ve shipped.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`glass rounded-2xl p-6 border ${p.color} flex flex-col gap-4 transition-all duration-200 hover:-translate-y-1`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs px-2 py-0.5 rounded-full glass border border-white/10 text-gray-400">
                  {p.badge}
                </span>
                {p.stars !== null && (
                  <span className="flex items-center gap-1 text-xs text-amber-400">
                    <Star size={12} fill="currentColor" /> {p.stars}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-semibold text-white text-lg mb-2">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-gray-400 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors"
                  >
                    <Github size={13} /> Code
                  </a>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <ExternalLink size={13} /> Live Demo
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
