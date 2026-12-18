import React from "react";
import config from "@/config/config.json";

interface LogoProps {
  src?: string;
}

const Logo: React.FC<LogoProps> = () => {
  const { title } = config.site;

  return (
    <a
      href="/"
      aria-label={title}
      className="navbar-brand inline-flex items-center gap-3 group"
    >
      {/* Abstract Orbital Constellation Mark (no letter icon) */}
      <svg
        width="48"
        height="48"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="size-12 shrink-0 transition-transform duration-500 group-hover:rotate-45"
      >
        <defs>
          <linearGradient
            id="avenzaOrbit1"
            x1="4"
            y1="8"
            x2="36"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#937AFF" />
          </linearGradient>
          <linearGradient
            id="avenzaOrbit2"
            x1="36"
            y1="8"
            x2="4"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#937AFF" />
            <stop offset="100%" stopColor="#4D36D0" />
          </linearGradient>
        </defs>
        {/* Intersecting elliptical orbits */}
        <ellipse
          cx="20"
          cy="20"
          rx="16"
          ry="7.5"
          transform="rotate(-35 20 20)"
          stroke="url(#avenzaOrbit1)"
          strokeWidth="2.2"
        />
        <ellipse
          cx="20"
          cy="20"
          rx="16"
          ry="7.5"
          transform="rotate(35 20 20)"
          stroke="url(#avenzaOrbit2)"
          strokeWidth="2.2"
        />
        {/* Core quantum node + satellite dots */}
        <circle cx="20" cy="20" r="3.6" fill="white" />
        <circle cx="32.5" cy="11.5" r="2.1" fill="#937AFF" />
        <circle cx="7.5" cy="28.5" r="2.1" fill="#937AFF" />
      </svg>

      {/* Clean bespoke wordmark */}
      <span className="flex flex-col leading-none">
        <span className="inline-flex items-baseline gap-1.5">
          <span className="text-[28px] font-bold tracking-[-0.03em] text-white font-secondary">
            avenza
          </span>
          <span className="size-2 rounded-full bg-primary inline-block mb-0.5" />
        </span>
        <span className="text-[10px] font-medium tracking-[0.14em] text-text-dark uppercase mt-1 hidden sm:inline">
          Innovative Solutions
        </span>
      </span>
    </a>
  );
};

export default Logo;
