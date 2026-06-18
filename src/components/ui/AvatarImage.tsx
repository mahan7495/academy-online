import Image from "next/image";
import { cn } from "@/lib/utils";

type AvatarImageProps = {
  src: string;
  alt: string;
  size?: number;
  className?: string;
};

export function AvatarImage({
  src,
  alt,
  size = 40,
  className,
}: AvatarImageProps) {
  const isRemote = src.startsWith("http");

  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      unoptimized={isRemote}
      className={cn("rounded-full object-cover", className)}
    />
  );
}
