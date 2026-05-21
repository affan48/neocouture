import { useState, useEffect, useRef } from "react";
import heroTexture from "@/assets/hero-texture.jpg";
import puffer from "@/assets/product-puffer.jpg";
import cargo from "@/assets/product-cargo.jpg";
import knit from "@/assets/product-knit.jpg";
import { MagneticButton } from "./MagneticButton";
import { useCart } from "@/hooks/useCart";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";

interface SlideData {
  tagline: string;
  title: string;
  price: string;
  desc: string;
  img: string;
  product?: {
    code: string;
    name: string;
    category: string;
    price: string;
    img: string;
  };
}

const slides: SlideData[] = [
  {
    tagline: "ARCHIVE 01 // PREMIUM DOWN",
    title: "Monolith Puffer Coat",
    price: "$1,240",
    desc: "Technical silhouette engineered with extreme volume in ripstop nylon. Insulated with 900-fill white goose down.",
    img: puffer,
    product: {
      code: "COAT-091",
      name: "Monolith Puffer",
      category: "Outer / Down",
      price: "$1,240",
      img: puffer,
    },
  },
  {
    tagline: "ARCHIVE 01 // LOWER TECHNICAL",
    title: "Cargo Flux System",
    price: "$680",
    desc: "Articulated knee paneling with modular 3D cargo flux compartments. Lightweight water-repellent shell.",
    img: cargo,
    product: {
      code: "PANT-042",
      name: "Cargo Flux System",
      category: "Lower / Technical",
      price: "$680",
      img: cargo,
    },
  },
  {
    tagline: "ARCHIVE 01 // UPPER KNITWEAR",
    title: "Substrate Layer Knit",
    price: "$520",
    desc: "High-gauge raw merino wool knitwear. Distressed detailing at hems with heavy thumbhole cuffs.",
    img: knit,
    product: {
      code: "KNIT-011",
      name: "Substrate Layer",
      category: "Upper / Knitwear",
      price: "$520",
      img: knit,
    },
  },
  {
    tagline: "A QUIET MANIFESTO",
    title: "We don't follow trends.",
    price: "",
    desc: "Technical silhouettes for the modern nomad. Constructed in silent micro-batches between Tokyo and Berlin.",
    img: heroTexture,
  },
];

export function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L">("M");
  const { addToCart } = useCart();
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const activeSlide = slides[activeIdx];

  const resetAutoplay = () => {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 8000);
  };

  useEffect(() => {
    resetAutoplay();
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, []);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
    resetAutoplay();
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % slides.length);
    resetAutoplay();
  };

  const handleSelectSize = (size: "S" | "M" | "L") => {
    setSelectedSize(size);
    resetAutoplay();
  };

  const handleQuickAdd = () => {
    if (activeSlide.product) {
      addToCart({
        code: activeSlide.product.code,
        name: activeSlide.product.name,
        category: activeSlide.product.category,
        price: activeSlide.product.price,
        img: activeSlide.product.img,
        size: selectedSize,
      });
    }
    resetAutoplay();
  };

  const handleScrollToCollections = () => {
    const el = document.getElementById("collections");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center px-6 pt-28 pb-20">
      {/* Background carousel */}
      <div className="absolute inset-0 z-0">
        {slides.map((s, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-[1200ms] cubic-bezier(0.19,1,0.22,1) ${
              idx === activeIdx ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={s.img}
              alt={s.title}
              className={`w-full h-full object-cover transition-transform duration-[8000ms] ease-out ${
                idx === activeIdx ? "scale-105" : "scale-100"
              }`}
              width={1920}
              height={1280}
              fetchPriority={idx === 0 ? "high" : "low"}
            />
          </div>
        ))}
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-onyx/75 via-onyx/40 to-onyx/90 z-20" />
        <div className="absolute inset-0 grain opacity-40 z-20" />
      </div>

      {/* Left Vertical Rail Info */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 z-30">
        <div className="w-px h-24 bg-bone/25 animate-line origin-top" />
        <span className="[writing-mode:vertical-rl] text-[9px] tracking-[0.4em] uppercase text-bone/45 font-mono">
          SERIES 01 // OBSIDIAN
        </span>
      </div>

      {/* Content overlay */}
      <div className="relative z-30 text-center max-w-[620px] px-4 flex flex-col items-center">
        {/* Animated Slide Tagline */}
        <p className="text-[10px] tracking-[0.45em] uppercase text-crimson font-semibold mb-5 font-mono animate-fade drop-shadow-md">
          {activeSlide.tagline}
        </p>

        {/* Dynamic Title */}
        <h1
          key={`title-${activeIdx}`}
          className="font-serif italic leading-[0.92] tracking-tight text-balance text-[clamp(2.5rem,7vw,5.5rem)] text-bone mb-6 drop-shadow-lg animate-reveal"
        >
          {activeSlide.title}
        </h1>

        {/* Description & Price */}
        <div
          key={`desc-${activeIdx}`}
          className="max-w-[44ch] mx-auto animate-fade [animation-delay:200ms] space-y-5"
        >
          <p className="text-sm md:text-base text-bone/60 leading-relaxed drop-shadow">
            {activeSlide.desc}
          </p>

          {activeSlide.price && (
            <div className="flex items-center justify-center gap-3 py-1">
              <span className="h-px w-6 bg-bone/20" />
              <span className="font-serif italic text-2xl text-bone/90">{activeSlide.price}</span>
              <span className="h-px w-6 bg-bone/20" />
            </div>
          )}
        </div>

        {/* Context-aware Shopping CTA / Sizing Controls */}
        <div className="mt-8 flex flex-col items-center gap-6 animate-fade [animation-delay:400ms]">
          {activeSlide.product ? (
            <div className="flex flex-col items-center gap-4">
              {/* Size Selector */}
              <div className="flex items-center gap-2 bg-basalt/60 backdrop-blur-md border border-bone/10 p-1.5 rounded-full">
                {(["S", "M", "L"] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => handleSelectSize(size)}
                    className={`size-9 rounded-full text-xs font-mono transition-all duration-300 ${
                      selectedSize === size
                        ? "bg-bone text-onyx font-bold scale-105"
                        : "text-bone/50 hover:text-bone hover:bg-white/5"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleQuickAdd}
                className="group flex items-center gap-3 bg-bone text-onyx hover:bg-crimson hover:text-bone font-medium py-3.5 px-8 rounded-full text-[11px] tracking-[0.3em] uppercase transition-all duration-500 hover:scale-[1.03] shadow-lg shadow-black/20"
              >
                <ShoppingBag className="size-4 shrink-0" />
                Reserve Piece / {selectedSize}
              </button>
            </div>
          ) : (
            <div onClick={handleScrollToCollections}>
              <MagneticButton>Enter Archive</MagneticButton>
            </div>
          )}
        </div>
      </div>

      {/* Slide Navigation Arrows */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 z-30 md:bottom-10">
        <button
          onClick={handlePrev}
          className="size-11 rounded-full border border-bone/15 bg-basalt/20 backdrop-blur-sm hover:border-bone hover:bg-basalt/50 text-bone/60 hover:text-bone flex items-center justify-center transition-all duration-300 hover:scale-105"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="size-4" />
        </button>

        {/* Slide Counter */}
        <span className="text-[10px] font-mono tracking-widest text-bone/50 select-none">
          0{activeIdx + 1} / 0{slides.length}
        </span>

        <button
          onClick={handleNext}
          className="size-11 rounded-full border border-bone/15 bg-basalt/20 backdrop-blur-sm hover:border-bone hover:bg-basalt/50 text-bone/60 hover:text-bone flex items-center justify-center transition-all duration-300 hover:scale-105"
          aria-label="Next Slide"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      {/* Coordinate & Year Tags */}
      <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 flex flex-col gap-1.5 z-30 font-mono">
        <span className="text-[9px] tracking-[0.4em] uppercase text-bone/60">35.6895° N // 13.4050° E</span>
        <span className="text-[9px] tracking-[0.4em] uppercase text-bone/35 hidden md:block">
          Tokyo · Berlin · Void Vault
        </span>
      </div>

      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-30 text-right font-mono">
        <span className="text-[9px] tracking-[0.4em] uppercase text-bone/60 block">FW 26—27 // ACTIVATE</span>
        <button
          onClick={handleScrollToCollections}
          className="text-[9px] tracking-[0.4em] uppercase text-bone/35 hover:text-crimson transition-colors block mt-2 text-right w-full cursor-pointer"
        >
          Scroll to Shop ↓
        </button>
      </div>
    </section>
  );
}
