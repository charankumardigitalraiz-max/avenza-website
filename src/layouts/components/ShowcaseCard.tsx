import React from "react";
import ImageMod from "@/layouts/components/ImageMod";

interface ShowcaseCardProps {
  title: string;
  subtitle: string;
  image: string;
  classNames?: string;
}

const ShowcaseCard: React.FC<ShowcaseCardProps> = ({
  title,
  subtitle,
  image,
  classNames = "",
}) => {
  return (
    <div
      className={`flex flex-col justify-between relative bg-primary/5 border border-border/50 rounded-2xl overflow-hidden ${classNames}`}
    >
      <div className="p-6 pt-10 text-center">
        <h3 className="text-h5-sm text-white font-semibold mb-2">{title}</h3>
        <p className="text-text text-sm leading-relaxed">{subtitle}</p>
      </div>
      <div className="relative flex items-center justify-center p-8">
        <ImageMod src={image} alt={title} className="w-full object-contain" />
      </div>
    </div>
  );
};

export default ShowcaseCard;
