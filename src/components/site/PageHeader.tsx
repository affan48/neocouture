type Props = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function PageHeader({ index, eyebrow, title, description }: Props) {
  return (
    <header className="pt-40 md:pt-52 pb-16 md:pb-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <span className="text-[10px] tracking-[0.5em] uppercase text-crimson">{index}</span>
        <div className="h-px w-16 bg-bone/20" />
        <span className="text-[10px] tracking-[0.5em] uppercase text-bone/40">{eyebrow}</span>
      </div>
      <h1 className="font-serif italic leading-[0.9] tracking-tight text-balance text-[clamp(3rem,10vw,9rem)] max-w-[16ch]">
        {title}
      </h1>
      {description && (
        <p className="mt-10 max-w-[52ch] text-bone/60 leading-relaxed text-base md:text-lg">
          {description}
        </p>
      )}
    </header>
  );
}
