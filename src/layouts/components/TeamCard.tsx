import React from "react";
import ImageMod from "@/layouts/components/ImageMod";

interface TeamCardProps {
  image: string;
  name: string;
  role: string;
}

const TeamCard: React.FC<TeamCardProps> = ({ image, name, role }) => {
  return (
    <div className="group relative rounded-3xl border border-white/12 bg-linear-to-b from-light/80 via-body/95 to-primary/10 p-3 sm:p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/55 hover:shadow-[0_20px_50px_-15px_rgba(147,122,255,0.32)] overflow-hidden">
      {/* Top luminous hairline on hover */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Portrait Frame */}
      <div className="relative overflow-hidden rounded-2xl bg-dark/60 border border-white/8">
        <ImageMod
          src={image}
          alt={name}
          className="w-full aspect-square object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-body/70 via-transparent to-transparent" />
      </div>

      {/* Card Body */}
      <div className="pt-3.5 sm:pt-4 pb-1 px-1 text-center">
        <h4 className="text-sm sm:text-base lg:text-lg font-bold text-white leading-snug">
          {name}
        </h4>
        <div className="mt-2 flex justify-center">
          <p className="inline-flex items-center px-3 py-1 rounded-full bg-primary/15 border border-primary/35 text-white/90 text-[10px] sm:text-xs font-medium leading-snug shadow-[0_6px_16px_-4px_rgba(147,122,255,0.38)] backdrop-blur-sm">
            {role}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
