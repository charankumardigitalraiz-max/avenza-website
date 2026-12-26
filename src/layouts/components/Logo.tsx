import React from "react";
import config from "@/config/config.json";

interface LogoProps {
  src?: string;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ src, className = "" }) => {
  const { title, logo } = config.site;

  return (
    <a
      href="/"
      aria-label={title}
      className={`navbar-brand inline-flex items-center shrink-0 group ${className}`}
    >
      <img
        src={src || logo}
        alt={title}
        width={180}
        height={95}
        className="h-11 sm:h-12 md:h-13 w-auto object-contain brightness-125 contrast-115 saturate-140 drop-shadow-[0_0_12px_rgba(34,211,238,0.45)] transition-all duration-300 group-hover:scale-[1.04] group-hover:brightness-135 group-hover:drop-shadow-[0_0_18px_rgba(56,189,248,0.75)]"
        draggable={false}
      />
    </a>
  );
};

export default Logo;
