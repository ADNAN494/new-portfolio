"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Magnetic from "./Magnetic";
import { profile } from "@/lib/content";

// The hero's signature: a MongoDB-style document that types itself out.
// Each line is a list of [text, colorClass] tokens.
const DOC = [
  [["{", "text-muted"]],
  [["  \"_id\"", "text-mint"], [": ", "text-muted"], ["\"dev_arsalan\"", "text-copper"], [",", "text-muted"]],
  [["  \"role\"", "text-mint"], [": ", "text-muted"], ["\"MERN Stack Developer\"", "text-copper"], [",", "text-muted"]],
  [["  \"experience\"", "text-mint"], [": ", "text-muted"], ["\"3+ years\"", "text-copper"], [",", "text-muted"]],
  [["  \"stack\"", "text-mint"], [": [", "text-muted"], ["\"Mongo\"", "text-copper"], [", ", "text-muted"], ["\"Express\"", "text-copper"], [", ", "text-muted"], ["\"React\"", "text-copper"], [", ", "text-muted"], ["\"Node\"", "text-copper"], ["],", "text-muted"]],
  [["  \"open_to_work\"", "text-mint"], [": ", "text-muted"], ["true", "text-[#9D8CFF]"], [",", "text-muted"]],
  [["  \"coffee_consumed\"", "text-mint"], [": ", "text-muted"], ["Infinity", "text-[#9D8CFF]"]],
  [["}", "text-muted"]],
];

const TOTAL = DOC.flat().reduce((n, [t]) => n + t.length, 0);

function TypedDoc() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? TOTAL : 0);

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    const id = setInterval(() => {
      i += 2;
      setCount(i);
      if (i >= TOTAL) clearInterval(id);
    }, 24);
    return () => clearInterval(id);
  }, [reduce]);

  let remaining = count;
  return (
    <pre className="font-mono text-[13px] sm:text-sm leading-relaxed overflow-x-auto">
      {DOC.map((line, li) => (
        <div key={li}>
          {line.map(([text, color], ti) => {
            if (remaining <= 0) return null;
            const shown = text.slice(0, remaining);
            remaining -= text.length;
            return (
              <span key={ti} className={color}>
                {shown}
              </span>
            );
          })}
        </div>
      ))}
      {count < TOTAL && <span className="caret text-copper">▌</span>}
    </pre>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};
const line = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.8, ease: [0.21, 0.65, 0.25, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();
  const [first, last] = profile.name.split(" ");

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="dotgrid absolute inset-0 pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-5 grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center w-full">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="font-mono text-sm text-mint mb-6"
          >
            // {profile.role} · {profile.location}
          </motion.p>

          <motion.h1
            variants={reduce ? undefined : container}
            initial="hidden"
            animate="show"
            className="font-display font-extrabold tracking-tight text-[15vw] sm:text-7xl lg:text-8xl leading-[0.95]"
          >
            <span className="block overflow-hidden">
              <motion.span variants={line} className="block">{first}</motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span variants={line} className="block text-copper">{last}.</motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="mt-7 max-w-xl text-muted text-lg leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                className="inline-block bg-copper text-ink font-semibold px-7 py-3.5 rounded-full hover:brightness-110 transition"
              >
                View my work
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-block border border-line text-fog px-7 py-3.5 rounded-full hover:border-mint hover:text-mint transition-colors"
              >
                Get in touch
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.21, 0.65, 0.25, 1] }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-copper/20 via-transparent to-mint/20 rounded-3xl blur-2xl" />
          <div className="relative rounded-2xl border border-line bg-surface/90 backdrop-blur">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-line">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              <span className="ml-3 font-mono text-xs text-muted">db.developers.findOne()</span>
            </div>
            <div className="p-5">
              <TypedDoc />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 font-mono text-xs text-muted hover:text-fog"
      >
        scroll ↓
      </motion.a>
    </section>
  );
}
