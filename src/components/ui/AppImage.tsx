
import Image, { type ImageProps } from "next/image";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface AppImageProps extends Omit<ImageProps, "src"> {
  src: string;
}

export function AppImage({ src, ...props }: AppImageProps) {
  const imageSrc = src.startsWith("http")
    ? src
    : `${BASE_PATH}${src.startsWith("/") ? src : `/${src}`}`;

  return <Image src={imageSrc} {...props} width={props.width} height={props.height} />;
}
