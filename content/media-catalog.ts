export type MediaAsset = {
  id: string;
  title: string;
  sourceType: "company-reference" | "placeholder";
  sourcePath?: string;
  publicPath: string;
  alt: string;
  notes?: string;
};

// This catalog maps real reference assets and the placeholder files
// used until project-owned web images are prepared.
export const mediaCatalog: MediaAsset[] = [
  {
    id: "brand-logo-reference",
    title: "Company Logo Board",
    sourceType: "company-reference",
    sourcePath: "C:/Users/DELL/Downloads/company logo.jpeg",
    publicPath: "/images/placeholders/brand-logo-reference.svg",
    alt: "HBS Steel Solutions brand reference placeholder",
    notes: "Original image is kept outside the repo; replace with optimized web exports.",
  },
  {
    id: "profile-pdf-reference",
    title: "Company Profile PDF",
    sourceType: "company-reference",
    sourcePath: "C:/Users/DELL/Downloads/hani black workshop_.pdf",
    publicPath: "/images/placeholders/company-profile-reference.svg",
    alt: "HBS company profile reference placeholder",
    notes: "Extract and optimize approved pages/images before public usage.",
  },
  {
    id: "hero-industrial-placeholder",
    title: "Hero Industrial Scene",
    sourceType: "placeholder",
    publicPath: "/images/placeholders/hero-industrial.svg",
    alt: "Industrial steel fabrication hero placeholder",
  },
];
