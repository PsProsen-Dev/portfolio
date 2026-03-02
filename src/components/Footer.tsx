"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04] py-8 px-6 z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="gradient-text font-bold text-sm">Prosen.</span>
          <span className="text-gray-700 text-xs">\u00a9 {new Date().getFullYear()} Prosenjit Paul (aka Prosen)</span>
        </div>
        <a href="https://wedigitalmitra.com" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full transition-all hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg, rgba(79,70,229,0.12), rgba(124,58,237,0.12))", border: "1px solid rgba(99,102,241,0.22)", color: "#818cf8" }}>
          \u2764\ufe0f Crafted with love by <span className="font-semibold">We Digital Mitra</span>
        </a>
      </div>
    </footer>
  );
}
