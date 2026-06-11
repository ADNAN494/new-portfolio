import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-28">
      <SectionHeading comment="// experience" title="Three years of git log" />
      <div className="mt-14 relative">
        <span className="absolute left-[7px] top-2 bottom-2 w-px bg-line hidden sm:block" />
        <div className="space-y-12">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.08}>
              <article className="relative sm:pl-12">
                <span className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2 border-copper bg-ink hidden sm:block" />
                <p className="font-mono text-xs text-mint">{job.period}</p>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  {job.role} <span className="text-muted font-body font-normal text-lg">@ {job.company}</span>
                </h3>
                <ul className="mt-4 space-y-2 max-w-2xl">
                  {job.points.map((pt) => (
                    <li key={pt} className="text-muted leading-relaxed flex gap-3">
                      <span className="text-copper mt-1.5 text-xs">●</span> {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span key={t} className="font-mono text-xs border border-line rounded-full px-3 py-1 text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
