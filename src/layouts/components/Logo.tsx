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
        className="h-11 sm:h-12 md:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        draggable={false}
      />
    </a>
  );
};

export default Logo;
