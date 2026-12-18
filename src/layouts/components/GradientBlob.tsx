import React from "react";

const GradientBlob: React.FC = () => {
  return (
    <div className="absolute inset-0 grid place-items-center size-full -z-10">
      <div className="w-full lg:w-2/3 h-225 bg-radial from-primary/30 to-transparent from-0% to-70% rounded-full"></div>
    </div>
  );
};

export default GradientBlob;
