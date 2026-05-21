import main from "@/assets/lookbook-main.jpg";
import detail from "@/assets/lookbook-detail.jpg";

export function Lookbook() {
  return (
    <section id="editorial" className="py-32 md:py-56 px-6 md:px-10 bg-basalt relative overflow-hidden">
      <div className="absolute -top-32 -right-32 size-[500px] bg-crimson/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 md:gap-8">
        <div className="col-span-12 mb-16 md:mb-28 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-[10px] tracking-[0.5em] uppercase text-bone/40 block mb-4">03 / Editorial</span>
            <h2 className="text-5xl md:text-8xl font-serif italic max-w-[16ch] leading-[0.9] text-balance">
              Anonymous in the concrete jungle.
            </h2>
          </div>
          <span className="text-[10px] tracking-[0.4em] uppercase text-bone/40 md:text-right">
            Plates 01 — 12 <br /> Captured Berlin, MMXXIV
          </span>
        </div>

        <figure className="col-span-12 md:col-span-7 relative z-10">
          <div className="overflow-hidden">
            <img
              src={main}
              alt="Anonymous figure in concrete corridor"
              loading="lazy"
              width={1200}
              height={1500}
              className="w-full aspect-[4/5] object-cover transition-transform duration-[1800ms] ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-[1.04]"
            />
          </div>
          <figcaption className="mt-8 max-w-[44ch] text-sm leading-relaxed text-bone/60">
            <span className="text-[10px] tracking-[0.4em] uppercase text-bone/40 block mb-3">Plate 01</span>
            The architectural resonance of the city informs the structure of the garment. Each seam
            is a direct response to the brutalist horizon.
          </figcaption>
        </figure>

        <figure className="col-span-12 md:col-span-4 md:col-start-9 md:-mt-40">
          <div className="overflow-hidden">
            <img
              src={detail}
              alt="Silver chain detail under dark hood"
              loading="lazy"
              width={800}
              height={1200}
              className="w-full aspect-[2/3] object-cover transition-transform duration-[1800ms] ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-[1.04]"
            />
          </div>
          <figcaption className="mt-10 md:text-right">
            <span className="font-serif italic text-3xl md:text-4xl block leading-tight text-bone/90">
              &ldquo;Silence is the new <br /> luxury.&rdquo;
            </span>
            <span className="text-[10px] tracking-[0.4em] text-bone/40 mt-5 block uppercase">
              Manifesto 08 — A. Yamaguchi
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
