import { marquee } from "@/lib/content";

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="border-y border-line bg-surface/40 overflow-hidden py-4" aria-hidden="true">
      <div className="marquee-track flex gap-10">
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-mono text-sm text-muted whitespace-nowrap">
            {item} <span className="text-copper">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
