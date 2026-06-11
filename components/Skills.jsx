"use client";

import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { pillars } from "@/lib/content";

export default function Skills() {
  const reduce = useReducedMotion();
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading comment="// skills" title="The four letters I live by" />
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {pillars.map((p, i) => (
          <motion.div
            key={p.letter}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.21, 0.65, 0.25, 1] }}
            whileHover={reduce ? undefined : { y: -8 }}
            className="group rounded-2xl border border-line bg-surface/60 p-6 hover:border-mint/40 transition-colors"
          >
            <p className="font-display text-7xl font-extrabold text-fog/10 group-hover:text-copper/70 transition-colors leading-none">
              {p.letter}
            </p>
            <h3 className="mt-4 font-display text-xl font-bold">{p.name}</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">{p.blurb}</p>
            <ul className="mt-5 space-y-2">
              {p.items.map((item) => (
                <li key={item} className="font-mono text-xs text-muted flex items-center gap-2">
                  <span className="text-mint">▸</span> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
