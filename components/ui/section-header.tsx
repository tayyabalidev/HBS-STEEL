type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-500 md:text-xs">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-steel-900 md:text-5xl">{title}</h2>
      <p className="max-w-2xl text-sm leading-relaxed text-steel-700 md:text-[17px]">{description}</p>
    </div>
  );
}
