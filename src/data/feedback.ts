export type FeedbackCardItem = {
  id: string;
  imageSrc?: string;
  imageAlt?: string;
  tintClass?: string;
};

export const DEFAULT_FEEDBACK_ITEMS: FeedbackCardItem[] = [
  {
    id: "fb-1",
    imageSrc: "/assets/images/feedbacks/1.png",
    imageAlt: "Telegram feedback with a photo of a family canvas on the wall",
    tintClass: "bg-[#f3f2fc] border-[#e4e1fa]",
  },
  {
    id: "fb-2",
    imageSrc: "/assets/images/feedbacks/2.png",
    imageAlt: "WhatsApp feedback sharing how impressed the teacher was with the canvas",
    tintClass: "bg-[#fdf5ea] border-[#f6e5cf]",
  },
  {
    id: "fb-3",
    imageSrc: "/assets/images/feedbacks/3.png",
    imageAlt: "WhatsApp feedback sharing how impressed the teacher was with the canvas",
    tintClass: "bg-[#effaf2] border-[#d8f3e0]",
  },
  {
    id: "fb-4",
    imageSrc: "/assets/images/feedbacks/4.png",
    imageAlt: "WhatsApp feedback sharing how impressed the teacher was with the canvas",
    tintClass: "bg-[#fdf0f1] border-[#f8dbde]",
  },
  {
    id: "fb-5",
    imageSrc: "/assets/images/feedbacks/5.png",
    imageAlt: "WhatsApp feedback sharing how impressed the teacher was with the canvas",
    tintClass: "bg-[#f5f0fc] border-[#e7dcfb]",
  },
  {
    id: "fb-6",
    imageSrc: "/assets/images/feedbacks/6.png",
    imageAlt: "WhatsApp feedback sharing how impressed the teacher was with the canvas",
    tintClass: "bg-[#eef4fd] border-[#d7e5fb]",
  },
];