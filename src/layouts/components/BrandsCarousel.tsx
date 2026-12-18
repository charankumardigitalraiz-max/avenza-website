import React from "react";
import type { BrandsSection } from "@/types";

interface BrandsCarouselProps {
  brandsData: BrandsSection;
}

const BrandsCarousel: React.FC<BrandsCarouselProps> = ({ brandsData }) => {
  if (!brandsData?.enable) return null;

  const brandUrls = brandsData.images.map((img) => img.src);

  return (
    <section className="section-sm py-12! xl:py-16!">
      <div className="container">
        <div className="text-center mb-10">
          <p
            className="text-text-light text-base"
            dangerouslySetInnerHTML={{ __html: brandsData.title }}
          />
        </div>
        <div
          className="flex gap-10 xl:gap-x-16 flex-wrap justify-center items-center [&>img]:lg:h-8"
          data-trusted-brands-images={JSON.stringify(brandUrls)}
        >
          {/* Handled by script: main.js updateTrustedPartners() */}
        </div>
      </div>
    </section>
  );
};

export default BrandsCarousel;
