import { forwardRef, type VideoHTMLAttributes } from "react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function resolveAssetPath(path?: string): string | undefined {
  if (!path) return undefined;
  if (/^(https?:\/\/|data:|blob:)/.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export interface AppVideoProps extends Omit<VideoHTMLAttributes<HTMLVideoElement>, "src" | "poster"> {
  src: string;
  poster?: string;
}

export const AppVideo = forwardRef<HTMLVideoElement, AppVideoProps>(
  function AppVideo({ src, poster, ...props }, ref) {
    const videoSrc = resolveAssetPath(src);
    const posterSrc = resolveAssetPath(poster);

    return <video ref={ref} src={videoSrc} poster={posterSrc} {...props} />;
  }
);