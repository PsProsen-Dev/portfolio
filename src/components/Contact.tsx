"use client";

import { motion } from "framer-motion";
import { Mail, Github, Twitter, Linkedin, Instagram, ArrowUpRight } from "lucide-react";

const links = [
  { icon: Mail,      label: "Email",     value: "psprosen.me@gmail.com",     href: "mailto:psprosen.me@gmail.com",       color: "hover:text-red-400"  },
  { icon: Github,    label: "GitHub",    value: "@PsProsen-Dev",              href: "https://github.com/PsProsen-Dev",   color: "hover:text-gray-200" },
  { icon: Twitter,   label: "Twitter/X", value: "@ProsenPs",                  href: "https://twitter.com/ProsenPs",      color: "hover:text-sky-400"  },
  { icon: Linkedin,  label: "LinkedIn",  value: "psprosen",                   href: "https://linkedin.com/in/psprosen",  color: "hover:text-blue-400" },
  { icon: Instagram, label: "Instagram", value: "@psprosen.me",               href: "https://instagram.com/psprosen.me", color: "hover:text-pink-400" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}
          className="relative rounded-3xl p-10 md:p-14 overflow-hidden mb-10 text-center"
          style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.10) 50%, rgba(20,184,166,0.08) 100%)", border: "1px solid rgba(99,102,241,0.2)" }}>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
          <span className="inline-block text-indigo-400 text-xs font-mono uppercase tracking-[0.2em] border border-indigo-500/25 rounded-full px-3 py-1 mb-5">Contact</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Let&apos;s <span className="gradient-text">Work Together</span></h2>
          <p className="text-gray-400 max-w-md mx-auto leading-relaxed mb-8">Open to freelance projects, collabs, and interesting builds. West Bengal, India \u2192 working globally.</p>
          <a href="mailto:psprosen.me@gmail.com" className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all duration-200 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5">
            <Mail size={16} /> Send a Message
          </a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {links.map((l, i) => { const Icon = l.icon; return (
            <motion.a key={l.label} href={l.href} target={l.href.startsWith("mailto") ? "_self" : "_blank"} rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -3 }} className={`group flex items-center gap-3 glass-strong rounded-xl p-4 border border-white/[0.05] hover:border-white/[0.12] transition-all duration-200 text-gray-400 ${l.color}`}>
              <Icon size={16} className="shrink-0" />
              <div className="min-w-0"><div className="text-xs text-gray-600 mb-0.5">{l.label}</div><div className="text-sm font-medium truncate">{l.value}</div></div>
              <ArrowUpRight size={13} className="ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ); })}
        </div>
      </div>
    </section>
  );
}
