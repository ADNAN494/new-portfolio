import Reveal from "./Reveal";

export default function SectionHeading({ comment, title }) {
  return (
    <Reveal>
      <p className="font-mono text-sm text-mint/80 mb-3">{comment}</p>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">{title}</h2>
    </Reveal>
  );
}
