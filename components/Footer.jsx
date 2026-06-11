import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} {profile.name} — built with Next.js & Framer Motion
        </p>
        <a href="#top" className="font-mono text-xs text-muted hover:text-copper transition-colors">
          back to top ↑
        </a>
      </div>
    </footer>
  );
}
