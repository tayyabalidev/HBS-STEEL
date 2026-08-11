export type MediaAsset = {
  id: string;
  title: string;
  sourceType: "company-reference" | "placeholder" | "image";
  sourcePath?: string;
  publicPath: string;
  alt: string;
  notes?: string;
};

export const mediaCatalog: MediaAsset[] = [
  {
    id: "brand-logo",
    title: "Company Logo",
    sourceType: "image",
    publicPath: "/images/company-logo.jpeg",
    alt: "HBS Steel Solutions logo",
  },
  {
    id: "company-profile-reference",
    title: "Company Profile Reference",
    sourceType: "image",
    publicPath: "/images/company-profile-reference.svg",
    alt: "HBS company profile reference",
  },
  {
    id: "hero-industrial",
    title: "Hero Industrial Scene",
    sourceType: "image",
    publicPath: "/images/hero-industrial.png",
    alt: "Industrial steel fabrication hero background",
  },
];
