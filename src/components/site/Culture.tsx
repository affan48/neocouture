import c1 from "@/assets/culture-1.jpg";
import c2 from "@/assets/culture-2.jpg";
import c3 from "@/assets/culture-3.jpg";

export function Culture() {
  return (
    <section id="culture" className="py-28 md:py-40 px-6 md:px-10 bg-basalt">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] tracking-[0.5em] uppercase text-bone/40 block mb-4">05 / Movement</span>
            <h2 className="font-serif italic text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[14ch]">
              Worn by the underground.
            </h2>
          </div>
          <a href="#" className="text-[10px] tracking-[0.4em] uppercase border-b border-bone/20 pb-2 self-start md:self-end hover:border-crimson hover:text-crimson transition-colors duration-500">
            #VOIDARCHIVE →
          </a>
        </div>

        <div className="grid grid-cols-12 grid-rows-2 gap-3 md:gap-4 h-[560px] md:h-[680px]">
          <div className="col-span-7 row-span-2 relative overflow-hidden group">
            <img src={c1} alt="Tokyo neon street fashion" loading="lazy" width={1000} height={1000} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105 grayscale group-hover:grayscale-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 text-bone">
              <span className="text-[10px] tracking-[0.4em] uppercase text-bone/60 block mb-2">Culture / 01</span>
              <p className="font-serif italic text-2xl md:text-3xl max-w-[20ch]">A movement, not a market.</p>
            </div>
          </div>
          <div className="col-span-5 row-span-1 relative overflow-hidden group">
            <img src={c2} alt="Design studio sketches" loading="lazy" width={800} height={800} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105" />
            <span className="absolute top-4 left-4 text-[10px] tracking-[0.4em] uppercase text-bone/70">02 / Atelier</span>
          </div>
          <div className="col-span-5 row-span-1 relative overflow-hidden group">
            <img src={c3} alt="Concrete boutique interior" loading="lazy" width={800} height={800} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105" />
            <span className="absolute top-4 left-4 text-[10px] tracking-[0.4em] uppercase text-bone/70">03 / Flagship</span>
          </div>
        </div>
      </div>
    </section>
  );
}
