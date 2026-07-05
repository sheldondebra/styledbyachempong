"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { PRODUCT_IMAGE_PLACEHOLDER } from "@/lib/product-images";

function isRemoteSrc(src: ImageProps["src"]): src is string {
  return (
    typeof src === "string" &&
    (src.startsWith("http://") || src.startsWith("https://"))
  );
}

type ProductImageProps = Omit<ImageProps, "unoptimized"> & {
  unoptimized?: boolean;
};

/**
 * Remote product URLs use a plain img to avoid next/image dev reload flicker.
 * Local assets go through next/image. Broken URLs fall back to a placeholder.
 */
export function ProductImage({
  src,
  alt,
  className,
  fill,
  sizes,
  priority,
  loading,
  ...props
}: ProductImageProps) {
  const initialSrc = typeof src === "string" ? src : "";
  const [imgSrc, setImgSrc] = useState(initialSrc);
  const [failed, setFailed] = useState(false);

  function handleError() {
    if (!failed && imgSrc !== PRODUCT_IMAGE_PLACEHOLDER) {
      setFailed(true);
      setImgSrc(PRODUCT_IMAGE_PLACEHOLDER);
    }
  }

  if (isRemoteSrc(imgSrc)) {
    const loadMode = loading ?? (priority ? "eager" : "lazy");

    if (fill) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imgSrc}
          alt={alt ?? ""}
          loading={loadMode}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          onError={handleError}
          className={className}
          style={{
            position: "absolute",
            inset: 0,
            height: "100%",
            width: "100%",
            objectFit: "cover",
          }}
        />
      );
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imgSrc}
        alt={alt ?? ""}
        loading={loadMode}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        onError={handleError}
        className={className}
        width={typeof props.width === "number" ? props.width : undefined}
        height={typeof props.height === "number" ? props.height : undefined}
      />
    );
  }

  return (
    <Image
      src={imgSrc || PRODUCT_IMAGE_PLACEHOLDER}
      alt={alt ?? ""}
      className={className}
      fill={fill}
      sizes={sizes}
      priority={priority}
      loading={loading}
      onError={handleError}
      {...props}
    />
  );
}
