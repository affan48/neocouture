import { useEffect, useState } from "react";

function pad(n: number) { return n.toString().padStart(2, "0"); }

export function Drop() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const target = new Date();
    target.setDate(target.getDate() + 12);
    target.setHours(20, 0, 0, 0);
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setT({ d, h, m, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="py-28 md:py-40 px-6 md:px-10 bg-onyx border-t border-bone/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8 items-end">
        <div className="col-span-12 md:col-span-6">
          <span className="text-[10px] tracking-[0.5em] uppercase text-crimson block mb-4">02 / Limited Release</span>
          <h2 className="font-serif italic text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[12ch]">
            Obsidian unlocks at midnight.
          </h2>
        </div>
        <div className="col-span-12 md:col-span-6 md:text-right">
          <div className="flex md:justify-end gap-6 md:gap-10 font-serif">
            {[
              { l: "Days", v: pad(t.d) },
              { l: "Hours", v: pad(t.h) },
              { l: "Min", v: pad(t.m) },
              { l: "Sec", v: pad(t.s) },
            ].map((x) => (
              <div key={x.l} className="flex flex-col">
                <span className="text-5xl md:text-7xl italic tabular-nums leading-none">{x.v}</span>
                <span className="text-[10px] tracking-[0.4em] uppercase text-bone/40 mt-3">{x.l}</span>
              </div>
            ))}
          </div>
          <p className="mt-10 text-xs tracking-[0.3em] uppercase text-bone/50">
            44 numbered pieces · No restocks · Notify list closing soon
          </p>
        </div>
      </div>
    </section>
  );
}
