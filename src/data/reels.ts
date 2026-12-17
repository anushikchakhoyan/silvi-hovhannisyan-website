export interface InstagramReelItem {
  id: string;
  key: string;
  reelUrl: string;
  coverImage: string;
  previewVideo?: string;
}

export const INSTAGRAM_REELS: readonly InstagramReelItem[] = [
  {
    id: "reel-1",
    key: "reel1",
    reelUrl: "/videos/1.mp4",
    coverImage: "/images/1-cover.jpg",
  },
  {
    id: "reel-2",
    key: "reel2",
    reelUrl: "/videos/2.mp4",
    coverImage: "/images/2-cover.jpg",
  },
  {
    id: "reel-3",
    key: "reel3",
    reelUrl: "/videos/3.mp4",
    coverImage: "/images/3-cover.jpg",
  },
  {
    id: "reel-4",
    key: "reel4",
    reelUrl: "/videos/4.mp4",
    coverImage: "/images/4-cover.jpg",
  },
] as const;