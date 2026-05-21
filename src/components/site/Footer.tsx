export function Footer() {
  return (
    <footer className="bg-onyx px-6 md:px-10 pt-24 md:pt-32 pb-10 border-t border-bone/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 gap-10 md:gap-16">
          <div className="col-span-12 md:col-span-5">
            <h3 className="font-serif italic text-5xl md:text-7xl leading-[0.95] tracking-tight max-w-[14ch]">
              Enter the void.
            </h3>
            <p className="mt-6 text-sm text-bone/50 max-w-[44ch] leading-relaxed">
              Notes on releases, manifestos, and atelier transmissions. Sent rarely.
            </p>
            <form className="mt-10 flex items-end gap-4 border-b border-bone/20 pb-3 focus-within:border-crimson transition-colors">
              <input
                type="email"
                placeholder="EMAIL@SYSTEM.VOID"
                className="bg-transparent w-full text-[11px] tracking-[0.3em] uppercase placeholder:text-bone/30 focus:outline-none"
              />
              <button className="text-[10px] tracking-[0.4em] uppercase text-bone/80 hover:text-crimson transition-colors">
                Submit →
              </button>
            </form>
          </div>

          <div className="col-span-6 md:col-span-2 md:col-start-8">
            <span className="text-[10px] tracking-[0.4em] uppercase text-bone/30 block mb-6">Index</span>
            <ul className="space-y-4 text-sm">
              <li><a href="#collections" className="hover:text-crimson transition-colors">Collections</a></li>
              <li><a href="#editorial" className="hover:text-crimson transition-colors">Editorial</a></li>
              <li><a href="#stylist" className="hover:text-crimson transition-colors">Stylist</a></li>
              <li><a href="#culture" className="hover:text-crimson transition-colors">Culture</a></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <span className="text-[10px] tracking-[0.4em] uppercase text-bone/30 block mb-6">Studio</span>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-crimson transition-colors">Manifesto</a></li>
              <li><a href="#" className="hover:text-crimson transition-colors">Stockists</a></li>
              <li><a href="#" className="hover:text-crimson transition-colors">Press</a></li>
              <li><a href="#" className="hover:text-crimson transition-colors">Care</a></li>
            </ul>
          </div>
          <div className="col-span-12 md:col-span-1">
            <span className="text-[10px] tracking-[0.4em] uppercase text-bone/30 block mb-6">Signal</span>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-crimson transition-colors">IG</a></li>
              <li><a href="#" className="hover:text-crimson transition-colors">TT</a></li>
              <li><a href="#" className="hover:text-crimson transition-colors">DC</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-24 md:mt-32 overflow-hidden">
          <h4 className="font-serif italic text-[22vw] md:text-[18vw] leading-[0.8] tracking-tight text-bone/[0.06] whitespace-nowrap select-none">
            VOID · ARCHIVE
          </h4>
        </div>

        <div className="mt-10 pt-8 border-t border-bone/5 flex flex-col md:flex-row md:justify-between gap-4 text-[10px] tracking-[0.3em] uppercase text-bone/30">
          <span>© MMXXIV Void Movement · Designed in Tokyo, Produced in Silence</span>
          <span>Terms of Protocol · Privacy</span>
        </div>
      </div>
    </footer>
  );
}
