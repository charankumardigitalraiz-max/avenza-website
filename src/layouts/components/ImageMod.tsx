import React from "react";

interface ImageModProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  decoding?: "async" | "auto" | "sync";
  format?: "auto" | "avif" | "jpeg" | "png" | "svg" | "webp";
  fit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  class?: string;
  className?: string;
  style?: React.CSSProperties;
}

const ImageMod: React.FC<ImageModProps> = ({
  src,
  alt,
  width,
  height,
  loading,
  decoding,
  class: classProp,
  className,
  style,
  fit = "contain",
}) => {
  const combinedClass = [classProp, className].filter(Boolean).join(" ");

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      className={combinedClass || undefined}
      style={{
        objectFit: fit,
        ...style,
      }}
    />
  );
};

export default ImageMod;
