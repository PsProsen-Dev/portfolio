"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">
          © {new Date().getFullYear()} Prosenjit Paul (aka Prosen). All rights reserved.
        </p>
        <a
          href="https://wedigitalmitra.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-white transition-colors"
        >
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs"
            style={{
              background: "linear-gradient(135deg, rgba(79,70,229,0.15), rgba(124,58,237,0.15))",
              border: "1px solid rgba(99,102,241,0.25)",
              color: "#818cf8",
            }}
          >
            ❤️ Crafted by We Digital Mitra
          </span>
        </a>
      </div>
    </footer>
  );
}
