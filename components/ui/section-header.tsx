type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">{eyebrow}</p>
      <h2 className="text-2xl font-semibold tracking-tight text-steel-900 md:text-4xl">{title}</h2>
      <p className="text-sm leading-relaxed text-steel-700 md:text-base">{description}</p>
    </div>
  );
}
