import Reveal from "@/components/Reveal";

const TOOLS = ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Three.js", "Vercel"];

export default function StackRow() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-10">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-white/[0.08] pt-10">
          <p className="font-mono text-xs uppercase tracking-widest2 text-muted">
            04 — Stack
          </p>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {TOOLS.map((tool) => (
              <li
                key={tool}
                className="font-mono text-sm uppercase tracking-widest2 text-ink"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
