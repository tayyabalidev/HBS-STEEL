import Image from "next/image";

type ImagePlaceholderProps = {
  src: string;
  alt: string;
  label: string;
  showLabel?: boolean;
  className?: string;
};

export function ImagePlaceholder({ src, alt, label, showLabel = true, className }: ImagePlaceholderProps) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-steel-300 bg-white ${className ?? ""}`}>
      <Image src={src} alt={alt} fill className="object-cover" />
      {showLabel ? (
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900/90 to-transparent p-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/90">{label}</p>
        </div>
      ) : null}
    </div>
  );
}
