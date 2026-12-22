export interface Game {
  id: string;
  title: string;
  published: boolean;
  comingSoon?: boolean;
  mediaType: "image" | "video";
  mediaSrc: string;
  posterSrc?: string;
  googlePlayUrl?: string;
  appStoreUrl?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  mediaFit?: "cover" | "contain";
}

export const games: Game[] = [
  {
    id: "bull-bounce",
    title: "Bull Bounce",
    published: true,
    comingSoon: true,
    mediaType: "video",
    mediaSrc: "/games/bull-bounce/gameplay.mp4",
    posterSrc: "/games/bull-bounce/poster.webp",
    mediaFit: "contain",
  },
  {
    id: "juice-jam-3d",
    title: "Juice Jam 3D",
    published: true,
    comingSoon: true,
    mediaType: "video",
    mediaSrc: "/games/juice-jam-3d/gameplay.mp4",
    posterSrc: "/games/juice-jam-3d/poster.webp",
    mediaFit: "contain",
  },
];
