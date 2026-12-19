import React from "react";
import ImageMod from "./ImageMod";

interface StepCardProps {
  image: string;
  number: string;
  title: string;
  content: string;
}

const StepCard: React.FC<StepCardProps> = ({
  image,
  number,
  title,
  content,
}) => {
  return (
    <div
      className="group p-6 sm:p-8 xl:px-20 xl:py-5 relative transition-transform duration-300 hover:-translate-y-1"
      data-bn-card={number}
    >
      <div className="flex items-center flex-col lg:flex-row lg:justify-between gap-6">
        <div className="max-lg:order-2 flex items-center justify-center shrink-0">
          <ImageMod
            src={image}
            alt={`${title} tools`}
            className="max-h-24 sm:max-h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            height={142}
            width={220}
          />
        </div>

        <div className="relative grid place-items-center max-lg:order-1 shrink-0">
          <div className="text-[4.5rem] lg:text-[96px] font-extrabold t-stroke text-primary/20 lg:text-transparent leading-none select-none">
            {number}
          </div>
          <h3 className="text-h5-sm font-bold text-white tracking-wide absolute group-hover:text-primary transition-colors">
            {title}
          </h3>
        </div>

        <p className="lg:col-4 text-sm sm:text-[15px] text-text-light/85 leading-relaxed text-center lg:text-left max-lg:order-3">
          {content}
        </p>
      </div>

      <div className="absolute inset-0 size-full -z-10 pointer-events-none">
        <div
          className="border border-primary/25 lg:border-white/12 group-hover:border-primary/55 size-full rounded-t-4xl rounded-b-4xl bg-primary/10 lg:bg-light/55 corner-squircle transition-colors duration-300"
          style={{ transform: "perspective(120px) rotateX(-1.5deg)" }}
        ></div>
      </div>
    </div>
  );
};

export default StepCard;
