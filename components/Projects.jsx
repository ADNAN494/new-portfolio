"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/content";

// Abstract CSS "screenshots" so the site looks finished before real images exist.
function Art({ type, accent }) {
  if (type === "chat")
    return (
      <div className="p-5 space-y-3">
        {[64, 44, 72, 38].map((w, i) => (
          <div key={i} className={`flex ${i % 2 ? "justify-end" : ""}`}>
            <div
              className="h-7 rounded-xl"
              style={{ width: `${w}%`, background: i % 2 ? accent : "rgba(236,244,242,0.10)" }}
            />
          </div>
        ))}
      </div>
    );
  if (type === "chart")
    return (
      <div className="p-5 flex items-end gap-2 h-full">
        {[35, 55, 40, 75, 60, 90, 70].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md"
            style={{ height: `${h}%`, background: i === 5 ? accent : "rgba(236,244,242,0.12)" }}
          />
        ))}
      </div>
    );
  if (type === "api")
    return (
      <div className="p-5 font-mono text-xs space-y-2.5">
        {["GET    /api/jobs?q=react", "POST   /api/jobs", "GET    /api/jobs/:id", "DELETE /api/jobs/:id"].map((l, i) => (
          <p key={l}>
            <span style={{ color: accent }}>{l.split(" ")[0]}</span>
            <span className="text-muted"> {l.split(/\s+/).slice(1).join(" ")}</span>
            <span className="text-mint float-right">{i === 1 ? "201" : "200"}</span>
          </p>
        ))}
      </div>
    );
  // cart
  return (
    <div className="p-5 grid grid-cols-3 gap-3">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="rounded-lg bg-fog/10 aspect-[4/3] relative overflow-hidden">
          {i === 1 && <div className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: accent }} />}
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  const reduce = useReducedMotion();
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading comment="// projects" title="Selected work" />
      <div className="mt-12 grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.href}
            initial={reduce ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: (i % 2) * 0.12, ease: [0.21, 0.65, 0.25, 1] }}
            className="group rounded-2xl border border-line bg-surface/60 overflow-hidden hover:border-copper/50 transition-colors"
          >
            <div className="relative h-56 border-b border-line overflow-hidden bg-raised/60">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line">
                <span className="h-2.5 w-2.5 rounded-full bg-fog/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-fog/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-fog/15" />
              </div>
              <div className="h-[calc(100%-37px)] transition-transform duration-500 group-hover:scale-[1.04]">
                <Art type={p.art} accent={p.accent} />
              </div>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(420px 200px at 50% 110%, ${p.accent}26, transparent)` }}
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <span className="text-copper text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </div>
              <p className="mt-3 text-sm text-muted leading-relaxed">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono text-xs border border-line rounded-full px-3 py-1 text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
