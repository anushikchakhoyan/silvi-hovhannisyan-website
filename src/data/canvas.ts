
export type CanvasSizeItem = {
  id: string;
  label: string;
  dimensions: string;
  ratioClass: string;
  placementHint: string;
};

export const DEFAULT_CANVAS_SIZES: CanvasSizeItem[] = [
  {
    id: "mini-square",
    label: "Compact Square",
    dimensions: "30 × 30 cm · 12 × 12 in",
    ratioClass: "aspect-square w-36 sm:w-40",
    placementHint: "Bookshelves, entry consoles, or gallery clusters",
  },
  {
    id: "classic-portrait",
    label: "Classic Portrait",
    dimensions: "50 × 70 cm · 20 × 28 in",
    ratioClass: "aspect-[5/7] w-36 sm:w-40",
    placementHint: "Reading corners, narrow walls, and vertical accents",
  },
  {
    id: "editorial-landscape",
    label: "Editorial Landscape",
    dimensions: "90 × 60 cm · 35 × 24 in",
    ratioClass: "aspect-[3/2] w-48 sm:w-56",
    placementHint: "Above sofas, dining tables, and calm focal walls",
  },
  {
    id: "panoramic-wide",
    label: "Panoramic Statement",
    dimensions: "120 × 60 cm · 47 × 24 in",
    ratioClass: "aspect-[2/1] w-52 sm:w-60",
    placementHint: "Wide living rooms, studio walls, and architectural spans",
  },
];
