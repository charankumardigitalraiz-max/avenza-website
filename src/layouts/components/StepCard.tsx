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
    <div className="p-8 xl:px-40 xl:py-2 relative" data-bn-card={number}>
      <div className="flex items-center flex-col lg:flex-row lg:justify-between">
        <ImageMod
          src={image}
          alt={`${title} icon`}
          className="max-h-28 max-lg:order-1"
          height={142}
          width={142}
        />
        <div className="relative grid place-items-center max-lg:order-0">
          <div className="text-[5rem] lg:text-[100px] font-extrabold t-stroke text-primary/15 lg:text-transparent leading-none select-none">
            {number}
          </div>
          <h3 className="text-h5-sm font-bold absolute">{title}</h3>
        </div>
        <p className="lg:col-4 text-sm max-lg:my-8 max-lg:order-3">{content}</p>
      </div>
      <div className="absolute inset-0 size-full -z-10">
        <div
          className="border border-primary/25 lg:border-border size-full rounded-t-4xl rounded-b-4xl bg-primary/12 lg:bg-primary/5 corner-squircle"
          style={{ transform: "perspective(100px) rotateX(-2deg)" }}
        ></div>
      </div>
    </div>
  );
};

export default StepCard;
