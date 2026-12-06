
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
    dimensions: "20 × 30 cm",
    ratioClass: "aspect-square w-36 sm:w-40",
    placementHint: "Bookshelves, entry consoles, or gallery clusters",
  },
  {
    id: "classic-portrait",
    label: "Classic Portrait",
    dimensions: "30 × 40 cm",
    ratioClass: "aspect-[5/7] w-36 sm:w-40",
    placementHint: "Reading corners, narrow walls, and vertical accents",
  },
  {
    id: "editorial-landscape",
    label: "Editorial Landscape",
    dimensions: "40 × 50 cm ",
    ratioClass: "aspect-[3/2] w-48 sm:w-56",
    placementHint: "Above sofas, dining tables, and calm focal walls",
  },
  {
    id: "panoramic-wide",
    label: "Panoramic Statement",
    dimensions: "40 × 60 cm",
    ratioClass: "aspect-[2/1] w-52 sm:w-60",
    placementHint: "Wide living rooms, studio walls, and architectural spans",
  },
];
