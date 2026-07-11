const ITEMS = [
  "E-COMMERCE",
  "SISTEMAS DE RESERVAS",
  "LANDING PAGES",
  "TURNEROS ONLINE",
  "SITIOS INSTITUCIONALES",
  "NEXT.JS",
  "VERCEL",
];

function Track() {
  return (
    <div className="marquee-track animate-marquee">
      {[...ITEMS, ...ITEMS].map((item, i) => (
        <span
          key={i}
          className="mx-4 font-mono text-sm uppercase tracking-widest2 text-muted md:text-base"
        >
          {item} <span className="ml-4 text-accent">·</span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="border-y border-white/[0.08] py-6">
      <div className="overflow-hidden">
        <Track />
      </div>
    </div>
  );
}
