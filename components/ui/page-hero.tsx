type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="border-b border-steel-300 bg-[linear-gradient(120deg,#0d1b2a_0%,#12263a_55%,#1b2430_100%)] px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-400">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-white/80 md:text-lg">{description}</p>
      </div>
    </section>
  );
}
