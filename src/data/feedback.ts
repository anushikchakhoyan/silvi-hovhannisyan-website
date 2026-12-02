export type FeedbackCardItem = {
  id: string;
  quote: string;
  handle: string;
  tintClass?: string;
};

export const DEFAULT_FEEDBACK_ITEMS: FeedbackCardItem[] = [
  {
    id: "fb-1",
    quote: "Outstanding canvas tones and crisp print detail",
    handle: "@narek_studio",
    tintClass: "bg-[#f3f2fc] border-[#e4e1fa]",
  },
  {
    id: "fb-2",
    quote: "Fast, thoughtful sizing guidance from start to finish",
    handle: "@mariam_interiors",
    tintClass: "bg-[#fdf5ea] border-[#f6e5cf]",
  },
  {
    id: "fb-3",
    quote: "Consistently clean framing and warm paper feel!!",
    handle: "@tatev_home",
    tintClass: "bg-[#effaf2] border-[#d8f3e0]",
  },
  {
    id: "fb-4",
    quote: "Exceeded expectations on our living room wall",
    handle: "@david_arch",
    tintClass: "bg-[#fdf0f1] border-[#f8dbde]",
  },
  {
    id: "fb-5",
    quote: "Sleek proportions, effortless delivery experience",
    handle: "@ani_design",
    tintClass: "bg-[#f5f0fc] border-[#e7dcfb]",
  },
  {
    id: "fb-6",
    quote: "Print quality that speaks volumes in daylight",
    handle: "@armen_gallery",
    tintClass: "bg-[#eef4fd] border-[#d7e5fb]",
  },
];
