import stylist from "@/assets/ai-stylist.jpg";
import { useState } from "react";

const layers = [
  { id: "base", label: "Base Layer", options: ["Cotton Mesh Tee", "Merino Crew", "Tactical Long Sleeve"] },
  { id: "mid", label: "Mid Layer", options: ["Substrate Knit", "Tech Fleece", "—"] },
  { id: "shell", label: "Outer Shell", options: ["Gore-Void Parka", "Monolith Puffer", "Storm Cape"] },
  { id: "lower", label: "Lower", options: ["Cargo Flux", "Pleated Wool", "Tapered Nylon"] },
  { id: "acc", label: "Accessory", options: ["Chrome Chain 04", "Iron Cuff", "Silk Mask"] },
];

export function Stylist() {
  const [idx, setIdx] = useState<Record<string, number>>({});
  const cycle = (id: string, len: number) => setIdx((s) => ({ ...s, [id]: ((s[id] ?? 0) + 1) % len }));

  return (
    <section id="stylist" className="py-32 md:py-44 bg-onyx relative overflow-hidden">
      <div className="absolute top-1/3 right-0 size-[600px] bg-crimson/15 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 size-[400px] bg-bone/[0.03] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="mb-12 md:mb-16 text-center">
          <span className="text-[10px] tracking-[0.5em] uppercase text-crimson/90 block mb-4">04 / Neural Engine v2</span>
          <h2 className="font-serif italic text-5xl md:text-7xl leading-[0.95] tracking-tight">
            Build your fit.
          </h2>
        </div>

        <div className="bg-basalt/60 backdrop-blur-2xl ring-1 ring-bone/10 rounded-sm p-8 md:p-14 relative overflow-hidden">
          <div className="absolute -inset-px bg-gradient-to-br from-bone/5 via-transparent to-crimson/10 pointer-events-none" />

          <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center relative">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <p className="text-sm text-bone/60 max-w-[44ch] mb-10 text-pretty leading-relaxed">
                Input your environment. The engine synthesizes the optimal silhouette for your
                climate, palette, and intention.
              </p>

              <div className="divide-y divide-bone/10 border-y border-bone/10">
                {layers.map((l) => {
                  const i = idx[l.id] ?? 0;
                  return (
                    <button
                      key={l.id}
                      onClick={() => cycle(l.id, l.options.length)}
                      className="w-full flex justify-between items-center py-5 group text-left hover:pl-2 transition-all duration-500"
                    >
                      <span className="text-[11px] uppercase tracking-[0.3em] text-bone/80">{l.label}</span>
                      <span className="text-base text-bone/70 italic font-serif group-hover:text-crimson transition-colors duration-500 flex items-center gap-3">
                        {l.options[i]}
                        <span className="text-bone/30 text-[10px]">↻</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <button className="mt-12 w-full py-5 bg-bone text-onyx rounded-full text-[11px] font-semibold tracking-[0.35em] uppercase hover:bg-crimson hover:text-bone transition-colors duration-500">
                Generate Silhouette
              </button>
            </div>

            <div className="w-full md:w-1/2 order-1 md:order-2 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-crimson/30 blur-[100px] rounded-full" />
              <div className="relative z-10 w-full overflow-hidden">
                <img
                  src={stylist}
                  alt="Neural synthesis silhouette"
                  loading="lazy"
                  width={1000}
                  height={1400}
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-bone/10 pointer-events-none" />
                <span className="absolute top-4 left-4 text-[9px] tracking-[0.4em] uppercase text-bone/70 bg-onyx/60 backdrop-blur px-3 py-1.5">
                  Neural Synthesis · LIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
