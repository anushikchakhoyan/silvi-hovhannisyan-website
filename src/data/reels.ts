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
    reelUrl: "https://www.instagram.com/reel/Dehe0LTOl49/?utm_source=ig_web_button_share_sheet&hvrq=MzRlODBiNWFlZA==",
    coverImage: "/images/hero-cover.avif",
  },
  {
    id: "reel-2",
    key: "reel2",
    reelUrl: "https://www.instagram.com/reel/Dehe0LTOl49/?utm_source=ig_web_button_share_sheet&hvrq=MzRlODBiNWFlZA==",
    coverImage: "/images/hero-cover.avif",
  },
  {
    id: "reel-3",
    key: "reel3",
    reelUrl: "https://www.instagram.com/reel/Dehe0LTOl49/?utm_source=ig_web_button_share_sheet&hvrq=MzRlODBiNWFlZA==",
    coverImage: "/images/hero-cover.avif",
  },
  {
    id: "reel-4",
    key: "reel4",
    reelUrl: "https://www.instagram.com/reel/Dehe0LTOl49/?utm_source=ig_web_button_share_sheet&hvrq=MzRlODBiNWFlZA==",
    coverImage: "/images/hero-cover.avif",
  },
] as const;