export function Marquee() {
  const items = [
    "Hand-finished in Kyoto",
    "Limited release",
    "No restocks",
    "Technical heritage",
    "Free worldwide shipping over $400",
    "Made for the void",
  ];
  const loop = [...items, ...items];
  return (
    <div className="border-y border-bone/10 py-6 overflow-hidden bg-onyx">
      <div className="flex gap-16 animate-marquee whitespace-nowrap w-max">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center gap-16 font-serif italic text-2xl text-bone/70">
            {t}
            <span className="size-1.5 rounded-full bg-crimson" />
          </span>
        ))}
      </div>
    </div>
  );
}
