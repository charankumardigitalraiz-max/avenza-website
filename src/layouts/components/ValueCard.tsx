import React from "react";
import ImageMod from "@/layouts/components/ImageMod";

interface ValueCardProps {
  logo: string;
  title: string;
  list?: string[];
}

const ValueCard: React.FC<ValueCardProps> = ({ logo, title, list }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl bg-white/5 h-full">
      <ImageMod
        src={logo}
        alt={`${title} icon`}
        className="mb-3 sm:mb-6 max-sm:size-9"
      />
      <h3 className="text-[17px] sm:text-h5-sm font-bold leading-snug">
        {title}
      </h3>
      <ul className="stars-list mt-3 sm:mt-5 text-text-light/90 text-sm sm:text-base leading-relaxed space-y-2">
        {list?.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default ValueCard;
