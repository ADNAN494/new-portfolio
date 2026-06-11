import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { profile } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-32 text-center">
      <Reveal>
        <p className="font-mono text-sm text-mint mb-4">// contact</p>
        <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
          Have a project in mind?
          <br />
          <span className="text-copper">Let&apos;s ship it.</span>
        </h2>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="mt-6 max-w-xl mx-auto text-muted text-lg">
          I&apos;m currently open to full-time roles and freelance work. Tell me what you&apos;re building
          and I&apos;ll reply within 24 hours.
        </p>
      </Reveal>
      <Reveal delay={0.25}>
        <div className="mt-10">
          <Magnetic strength={0.3}>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block bg-copper text-ink font-semibold text-lg px-10 py-4 rounded-full hover:brightness-110 transition"
            >
              {profile.email}
            </a>
          </Magnetic>
        </div>
        <div className="mt-8 flex justify-center gap-6">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} className="font-mono text-sm text-muted hover:text-mint transition-colors">
              {s.label} ↗
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
