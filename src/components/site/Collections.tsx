import { useState } from "react";
import puffer from "@/assets/product-puffer.jpg";
import cargo from "@/assets/product-cargo.jpg";
import knit from "@/assets/product-knit.jpg";
import { useCart } from "@/hooks/useCart";
import { ShoppingBag } from "lucide-react";

type Product = {
  code: string;
  name: string;
  category: string;
  price: string;
  img: string;
  available?: string;
  offset?: string;
  tag?: string;
};

const products: Product[] = [
  { code: "COAT-091", name: "Monolith Puffer", category: "Outer / Down", price: "$1,240", img: puffer, available: "Available 10.24", tag: "Drop 001" },
  { code: "PANT-042", name: "Cargo Flux System", category: "Lower / Technical", price: "$680", img: cargo, offset: "mt-24" },
  { code: "KNIT-011", name: "Substrate Layer", category: "Upper / Knitwear", price: "$520", img: knit },
];

export function Collections() {
  const { addToCart } = useCart();
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, "S" | "M" | "L">>({
    "COAT-091": "M",
    "PANT-042": "M",
    "KNIT-011": "M",
  });

  const handleSelectSize = (code: string, size: "S" | "M" | "L") => {
    setSelectedSizes((prev) => ({ ...prev, [code]: size }));
  };

  const handleAdd = (p: Product) => {
    const size = selectedSizes[p.code] || "M";
    addToCart({
      code: p.code,
      name: p.name,
      category: p.category,
      price: p.price,
      img: p.img,
      size,
    });
  };

  return (
    <section id="collections" className="py-28 md:py-40 bg-onyx relative">
      <div className="px-6 md:px-10 mb-14 md:mb-20 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
        <div>
          <span className="text-[10px] tracking-[0.5em] uppercase text-bone/40 block mb-4">Series 01 / FW24</span>
          <h2 className="font-serif italic text-5xl md:text-7xl tracking-tight leading-[0.95] max-w-[14ch]">
            The Void Series
          </h2>
        </div>
        <div className="flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase text-bone/50">
          <div className="w-12 h-px bg-bone/30" />
          Scroll to explore
        </div>
      </div>

      <div className="flex gap-8 md:gap-16 overflow-x-auto hide-scrollbar px-6 md:px-10 snap-x snap-mandatory pb-6">
        {products.map((p, i) => (
          <article
            key={p.code}
            className={`shrink-0 w-[78vw] md:w-[460px] snap-center ${p.offset ?? ""}`}
            onMouseEnter={() => setHoveredCode(p.code)}
            onMouseLeave={() => setHoveredCode(null)}
          >
            <div className="relative group overflow-hidden bg-basalt outline outline-1 -outline-offset-1 outline-bone/5">
              <img
                src={p.img}
                alt={p.name}
                loading="lazy"
                width={900}
                height={1200}
                className="w-full aspect-[3/4] object-cover transition-all duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04] grayscale group-hover:grayscale-0"
              />
              {p.tag && (
                <span className="absolute top-5 left-5 text-[9px] tracking-[0.4em] uppercase bg-onyx/80 backdrop-blur-md text-bone px-3 py-1.5 border border-bone/10">
                  {p.tag}
                </span>
              )}

              {/* Shopping overlay inside image card */}
              <div className="absolute inset-0 bg-onyx/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-5">
                <div className="bg-onyx/95 backdrop-blur-md border border-bone/10 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono tracking-widest text-bone/55">SELECT SIZE:</span>
                    <div className="flex gap-2">
                      {(["S", "M", "L"] as const).map((size) => (
                        <button
                          key={size}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectSize(p.code, size);
                          }}
                          className={`size-7 text-[10px] font-mono transition-all rounded-full ${
                            selectedSizes[p.code] === size
                              ? "bg-bone text-onyx font-bold scale-105"
                              : "text-bone/50 hover:text-bone hover:bg-white/5"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAdd(p);
                    }}
                    className="w-full py-2.5 bg-bone text-onyx hover:bg-crimson hover:text-bone text-[9px] tracking-[0.25em] uppercase font-bold transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="size-3.5" />
                    Add Selection / {selectedSizes[p.code]}
                  </button>
                </div>
              </div>

              {/* Secondary visual fallback view tag */}
              <span className="absolute bottom-5 right-5 text-[10px] tracking-[0.3em] uppercase text-bone bg-onyx/80 group-hover:opacity-0 transition-opacity duration-300 px-4 py-2 backdrop-blur-md border border-bone/10">
                View / 0{i + 1}
              </span>
            </div>
            
            <div className="mt-6 flex justify-between items-start">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-bone/40 mb-2 font-mono">{p.code}</p>
                <h3 className="text-lg font-medium tracking-tight uppercase text-bone/90">{p.name}</h3>
                <p className="text-[11px] tracking-[0.2em] uppercase text-bone/50 mt-2">{p.category}</p>
              </div>
              <span className="font-serif italic text-xl text-bone/90">{p.price}</span>
            </div>
            {p.available && (
              <p className="mt-4 text-xs font-serif italic text-crimson/95">{p.available}</p>
            )}
          </article>
        ))}
        <div className="shrink-0 w-[60vw] md:w-[360px] snap-center flex items-center">
          <div className="w-full aspect-[3/4] border border-dashed border-bone/15 flex flex-col items-center justify-center text-center px-6 hover:border-crimson/50 transition-colors duration-700 cursor-pointer group">
            <span className="text-[10px] tracking-[0.4em] uppercase text-bone/40 group-hover:text-crimson transition-colors font-mono">
              The Archive
            </span>
            <p className="mt-4 font-serif italic text-2xl text-bone/80">42 pieces.</p>
            <p className="mt-1 font-serif italic text-2xl text-bone/40">View all →</p>
          </div>
        </div>
      </div>
    </section>
  );
}
