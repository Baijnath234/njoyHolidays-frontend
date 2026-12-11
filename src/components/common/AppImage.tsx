import type { ImgHTMLAttributes } from "react";

export type StaticImageData =
  | string
  | {
      src: string;
      height?: number;
      width?: number;
    };

export interface AppImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src: StaticImageData;
  fill?: boolean;
  priority?: boolean;
  unoptimized?: boolean;
}

/**
 * Drop-in replacement for next/image in the Vite SPA.
 */
export default function AppImage({
  src,
  fill = false,
  priority,
  unoptimized: _unoptimized,
  className = "",
  alt = "",
  loading,
  ...rest
}: AppImageProps) {
  const resolvedSrc = typeof src === "string" ? src : src.src;
  const resolvedLoading = loading ?? (priority ? "eager" : undefined);
  const fillClasses = fill ? "absolute inset-0 h-full w-full" : "";
  const combinedClassName = [fillClasses, className].filter(Boolean).join(" ");

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={resolvedLoading}
      className={combinedClassName || undefined}
      {...rest}
    />
  );
}
