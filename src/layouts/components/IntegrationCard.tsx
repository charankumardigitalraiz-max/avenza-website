import React from "react";
import DynamicIcon from "@/helpers/DynamicIcon";

interface IntegrationCardProps {
  icon: string;
  title: string;
  class?: string;
  className?: string;
}

const IntegrationCard: React.FC<IntegrationCardProps> = ({
  icon,
  title,
  class: iconClass = "",
  className = "",
}) => {
  const combinedIconClass = [iconClass, className].filter(Boolean).join(" ");

  return (
    <div className="p-6 xl:p-8 rounded-2xl bg-light border border-border group hover:border-primary/30 transition-all duration-300 text-center">
      <div className="mb-4 size-14 mx-auto rounded-xl bg-white/5 grid place-items-center">
        <DynamicIcon icon={icon} className={`text-3xl ${combinedIconClass}`} />
      </div>
      <h3 className="text-h6 font-semibold text-white">{title}</h3>
    </div>
  );
};

export default IntegrationCard;
