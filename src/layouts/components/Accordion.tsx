import React, { useState } from "react";

interface AccordionProps {
  index?: number;
  title: string;
  content?: string;
  isOpen?: boolean;
  onToggle?: () => void;
}

const Accordion: React.FC<AccordionProps> = ({
  index,
  title,
  content,
  isOpen: controlledOpen,
  onToggle,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const handleClick = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalOpen((prev) => !prev);
    }
  };

  const formattedIndex =
    index !== undefined ? String(index + 1).padStart(2, "0") : null;

  return (
    <div
      className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden ${
        isOpen
          ? "bg-linear-to-br from-light/95 via-body/95 to-primary/15 border-primary/60 shadow-[0_18px_48px_-16px_rgba(147,122,255,0.34)]"
          : "bg-light/65 border-white/10 hover:border-primary/40 hover:bg-light/85"
      }`}
    >
      {/* Top luminous hairline when open */}
      {isOpen && (
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent" />
      )}

      <button
        type="button"
        onClick={handleClick}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          {formattedIndex && (
            <span
              className={`size-8 rounded-xl text-xs font-bold grid place-items-center shrink-0 transition-all duration-300 ${
                isOpen
                  ? "bg-primary text-white shadow-[0_4px_14px_rgba(147,122,255,0.45)]"
                  : "bg-white/6 border border-white/10 text-text-dark group-hover:border-primary/40 group-hover:text-white"
              }`}
            >
              {formattedIndex}
            </span>
          )}
          <span
            className={`font-semibold text-base sm:text-lg leading-snug transition-colors duration-200 ${
              isOpen ? "text-white" : "text-white/90 group-hover:text-white"
            }`}
          >
            {title}
          </span>
        </div>

        <span
          className={`size-8 rounded-full shrink-0 grid place-items-center transition-all duration-300 ${
            isOpen
              ? "bg-primary text-white rotate-45 shadow-[0_0_16px_rgba(147,122,255,0.5)]"
              : "bg-primary/15 text-primary border border-primary/30 group-hover:bg-primary/25"
          }`}
        >
          <svg
            className="size-3.5"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 1V11M1 6H11"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-white/10 text-text-light/85 text-sm sm:text-base leading-relaxed sm:pl-[4.375rem]">
            {content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordion;
