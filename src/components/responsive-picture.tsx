import { publicPath } from "@/content/site-config";
import Image, { type ImageProps } from "next/image";

export type ResponsiveImageSources = {
  desktop: string;
  mobile: string;
};

type ResponsivePictureProps = Omit<ImageProps, "alt" | "src"> & {
  sources: ResponsiveImageSources;
  alt: string;
};

export function ResponsivePicture({
  sources,
  alt,
  ...imageProps
}: ResponsivePictureProps) {
  return (
    <picture className="responsive-picture">
      <source media="(max-width: 899px)" srcSet={publicPath(sources.mobile)} />
      <Image {...imageProps} src={publicPath(sources.desktop)} alt={alt} unoptimized />
    </picture>
  );
}
