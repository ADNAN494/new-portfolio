import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { stats, profile } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading comment="// about" title="The person behind the commits" />
      <div className="mt-12 grid lg:grid-cols-[1.3fr_1fr] gap-12">
        <Reveal delay={0.1}>
          <div className="space-y-5 text-muted text-lg leading-relaxed">
            <p>
              I&apos;m {profile.name}, a full-stack developer who has spent the last{" "}
              <span className="text-fog">three years</span> turning ideas into production apps with the
              MERN stack. I started as a junior fixing bugs in other people&apos;s code — now I architect
              APIs, design databases and ship interfaces that people actually enjoy using.
            </p>
            <p>
              My sweet spot is the full journey: modelling data in <span className="text-mint">MongoDB</span>,
              building secure <span className="text-mint">Express</span> APIs, crafting fast{" "}
              <span className="text-mint">React</span> frontends and deploying{" "}
              <span className="text-mint">Node</span> services that don&apos;t fall over at 2 a.m.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m usually reading engineering blogs, contributing to open
              source, or explaining to my family — again — what it is I actually do.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 content-start">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 + i * 0.08}>
              <div className="rounded-xl border border-line bg-surface/60 p-6 hover:border-copper/50 transition-colors">
                <p className="font-display text-4xl font-bold text-copper">{s.value}</p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
