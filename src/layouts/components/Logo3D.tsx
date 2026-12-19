import React, { useRef, useState } from "react";
import DynamicIcon from "@/helpers/DynamicIcon";

interface Logo3DProps {
  name: string;
  img?: string;
  icon?: string;
  color?: string;
  delay?: number;
  size?: "sm" | "md" | "lg";
  hideLabel?: boolean;
  interactiveOnly?: boolean;
}

const Logo3D: React.FC<Logo3DProps> = ({
  name,
  img,
  icon,
  color = "text-primary",
  delay = 0,
  size = "md",
  hideLabel = false,
  interactiveOnly = false,
}) => {
  const [dragAngle, setDragAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dragStartX = useRef(0);
  const baseAngle = useRef(0);

  const orbSize =
    size === "lg"
      ? "size-20 sm:size-22"
      : size === "sm"
        ? "size-13 sm:size-14"
        : "size-16 sm:size-18";
  const imgClass =
    size === "lg"
      ? "w-[70%] h-[70%] object-contain"
      : size === "sm"
        ? "w-[68%] h-[68%] object-contain"
        : "w-[70%] h-[70%] object-contain";
  const iconClass =
    size === "lg"
      ? `text-4xl sm:text-5xl ${color}`
      : size === "sm"
        ? `text-2xl sm:text-3xl ${color}`
        : `text-3xl sm:text-4xl ${color}`;

  const renderGraphic = () =>
    img ? (
      <img
        src={img}
        alt={name}
        draggable={false}
        className={`${imgClass} select-none pointer-events-none`}
      />
    ) : (
      <DynamicIcon
        icon={icon || "FaCube"}
        className={`${iconClass} select-none pointer-events-none`}
      />
    );

  // Four sides around the sphere (0°, 90°, 180°, 270°)
  const printFaces = [0, 90, 180, 270];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveOnly) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartX.current = e.clientX;
    baseAngle.current = dragAngle;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactiveOnly || !isDragging) return;
    const deltaX = e.clientX - dragStartX.current;
    setDragAngle(baseAngle.current + deltaX * 2.4);
  };

  const handlePointerEnd = () => {
    if (!interactiveOnly || !isDragging) return;
    setIsDragging(false);
    setDragAngle(0);
  };

  return (
    <div
      className={`group flex flex-col items-center text-center gap-2.5 transition-transform duration-300 hover:scale-110 ${
        interactiveOnly
          ? "touch-none select-none cursor-grab active:cursor-grabbing"
          : ""
      }`}
      onPointerEnter={() => interactiveOnly && setIsHovered(true)}
      onPointerLeave={() => {
        if (!interactiveOnly) return;
        setIsHovered(false);
        handlePointerEnd();
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      {/* Pure 100% Round 3D Ball (no preserve-3d planes that can ever show card edges) */}
      <div
        className={`relative ${orbSize} rounded-full overflow-hidden flex items-center justify-center`}
        style={{
          clipPath: "circle(50% at 50% 50%)",
          background:
            "radial-gradient(circle at 32% 28%, color-mix(in srgb, var(--color-light) 95%, white 14%) 0%, color-mix(in srgb, var(--color-primary) 24%, var(--color-body)) 50%, #020617 96%)",
          boxShadow:
            "inset -8px -10px 18px rgba(0,0,0,0.82), inset 5px 5px 12px rgba(255,255,255,0.16)",
        }}
      >
        {printFaces.map((angle, idx) => {
          // Mode 1: Continuous auto-wrap (default) or hover-wrap (interactiveOnly + hovered)
          const useAutoWrap = !interactiveOnly || (isHovered && !isDragging);

          if (useAutoWrap) {
            const cycleSec = interactiveOnly ? 2.8 : 7;
            const faceDelay =
              (interactiveOnly ? 0 : delay) - (cycleSec / 4) * (idx + 1);
            return (
              <div
                key={angle}
                aria-hidden={idx !== 0}
                className="absolute inset-0 flex items-center justify-center animate-ball-wrap"
                style={{
                  animationDuration: `${cycleSec}s`,
                  animationDelay: `${faceDelay.toFixed(2)}s`,
                }}
              >
                {renderGraphic()}
              </div>
            );
          }

          // Mode 2: Interactive rest (0°) or live mouse/touch drag spherical projection
          const totalRad = ((dragAngle + angle) * Math.PI) / 180;
          const cosVal = Math.cos(totalRad);
          const sinVal = Math.sin(totalRad);
          const isVisible = cosVal > 0.08;

          return (
            <div
              key={angle}
              aria-hidden={idx !== 0}
              className="absolute inset-0 flex items-center justify-center"
              style={{
                opacity: isVisible ? Math.min(1, cosVal * 1.35) : 0,
                transform: isVisible
                  ? `translateX(${(sinVal * 44).toFixed(2)}%) scaleX(${cosVal.toFixed(3)})`
                  : "scaleX(0)",
                transition: isDragging
                  ? "none"
                  : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease",
              }}
            >
              {renderGraphic()}
            </div>
          );
        })}
      </div>

      {!hideLabel && (
        <span className="text-xs sm:text-sm font-medium text-text-light/85 group-hover:text-white transition-colors leading-tight">
          {name}
        </span>
      )}
    </div>
  );
};

export default Logo3D;
