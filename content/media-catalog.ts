export type MediaAsset = {
  id: string;
  title: string;
  sourceType: "company-reference" | "placeholder" | "image";
  sourcePath?: string;
  publicPath: string;
  alt: string;
  notes?: string;
};

export const HERO_IMAGE = "/images/hero-workshop.jpg";

export const mediaCatalog: MediaAsset[] = [
  {
    id: "brand-logo",
    title: "Company Logo",
    sourceType: "image",
    publicPath: "/images/company-logo.jpeg",
    alt: "HBS Steel Solutions logo",
  },
  {
    id: "hero-workshop",
    title: "Workshop Laser Cutting Hero",
    sourceType: "image",
    publicPath: HERO_IMAGE,
    alt: "CNC laser cutting machine operating with sparks in the HBS workshop",
    notes: "Extracted from client PDF profile",
  },
  {
    id: "workshop-laser-cutting",
    title: "Workshop Laser Cutting",
    sourceType: "image",
    publicPath: "/images/workshop-laser-cutting.jpg",
    alt: "Industrial laser cutting machine in operation",
  },
  {
    id: "decorative-laser-cutting",
    title: "Decorative Laser Cutting",
    sourceType: "image",
    publicPath: "/images/decorative-laser-cutting.jpg",
    alt: "Laser cutting ornate decorative metal patterns",
  },
  {
    id: "precision-components",
    title: "Precision Components",
    sourceType: "image",
    publicPath: "/images/precision-components.jpg",
    alt: "Precision machined metal components",
  },
  {
    id: "steel-staircase",
    title: "Steel Staircase",
    sourceType: "image",
    publicPath: "/images/steel-staircase.jpg",
    alt: "Modern industrial steel staircase with metal railings",
  },
  {
    id: "structural-frame",
    title: "Structural Frame Fabrication",
    sourceType: "image",
    publicPath: "/images/structural-frame.jpg",
    alt: "Welded steel structural frame in the workshop",
  },
  {
    id: "industrial-shed",
    title: "Industrial Shed Interior",
    sourceType: "image",
    publicPath: "/images/industrial-shed.jpg",
    alt: "Interior of a large industrial steel shed",
  },
  {
    id: "laser-cut-window",
    title: "Laser-Cut Window",
    sourceType: "image",
    publicPath: "/images/laser-cut-window.jpg",
    alt: "Metal window with laser-cut geometric grille",
  },
  {
    id: "laser-cut-doors",
    title: "Laser-Cut Doors",
    sourceType: "image",
    publicPath: "/images/laser-cut-doors.jpg",
    alt: "Decorative laser-cut metal double doors",
  },
  {
    id: "powder-coating",
    title: "Powder Coating Line",
    sourceType: "image",
    publicPath: "/images/powder-coating.jpg",
    alt: "Industrial powder coating process on metal parts",
  },
  {
    id: "architectural-staircase",
    title: "Architectural Staircase",
    sourceType: "image",
    publicPath: "/images/architectural-staircase.jpg",
    alt: "Architectural metal and glass staircase installation",
  },
  {
    id: "i-beams-stock",
    title: "I-Beams Stock",
    sourceType: "image",
    publicPath: "/images/i-beams-stock.jpg",
    alt: "Stacked steel I-beams in warehouse storage",
  },
  {
    id: "handrail-welding",
    title: "Handrail Welding",
    sourceType: "image",
    publicPath: "/images/handrail-welding.jpg",
    alt: "Welder fabricating a curved handrail on site",
  },
  {
    id: "cnc-forming",
    title: "CNC Forming",
    sourceType: "image",
    publicPath: "/images/cnc-forming.jpg",
    alt: "CNC machine forming a steel beam",
  },
  {
    id: "pipe-rolling",
    title: "Pipe Rolling",
    sourceType: "image",
    publicPath: "/images/pipe-rolling.jpg",
    alt: "Large rolled metal pipe cylinder",
  },
  {
    id: "pipe-tube-stock",
    title: "Pipe and Tube Stock",
    sourceType: "image",
    publicPath: "/images/pipe-tube-stock.jpg",
    alt: "Stacked metal pipes and tubes in warehouse",
  },
  {
    id: "rolled-ring",
    title: "Rolled Ring",
    sourceType: "image",
    publicPath: "/images/rolled-ring.jpg",
    alt: "Precision rolled metal ring component",
  },
  {
    id: "heavy-machinery-parts",
    title: "Heavy Machinery Parts",
    sourceType: "image",
    publicPath: "/images/heavy-machinery-parts.jpg",
    alt: "Heavy machinery gears and replacement parts",
  },
  {
    id: "custom-fabrication-frame",
    title: "Custom Fabrication Frame",
    sourceType: "image",
    publicPath: "/images/custom-fabrication-frame.jpg",
    alt: "Custom fabricated steel machinery frame",
  },
];
