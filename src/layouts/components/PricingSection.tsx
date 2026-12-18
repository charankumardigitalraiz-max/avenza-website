import React from "react";
import GradientBlob from "./GradientBlob";
import PricingCard from "./PricingCard";
import type { Pricing } from "@/types";

interface PricingSectionProps {
  pricingData: Pricing;
  title?: string;
  content?: string;
  isHome?: boolean;
}

const PricingSection: React.FC<PricingSectionProps> = ({
  pricingData,
  title,
  content,
  isHome = true,
}) => {
  const sectionTitle = title ?? pricingData.page_header?.title ?? "";
  const sectionContent = content ?? pricingData.page_header?.content ?? "";

  return (
    <section
      className={`section-box ${isHome ? "" : "pt-0"} my-0 bg-transparent`}
      id="pricing"
    >
      <div className="container">
        <div className="section-container">
          {isHome && (
            <div className="section-intro centralize">
              <h2
                className="title hasHighlight"
                dangerouslySetInnerHTML={{ __html: sectionTitle }}
              />
              {sectionContent && <p>{sectionContent}</p>}
            </div>
          )}
          <div className="section-content">
            <div className="pricing-container">
              <div className="price-togger">
                <input
                  type="checkbox"
                  data-pricing-toggle
                  id="pricing-toggle"
                  className="hidden"
                />
                <label htmlFor="pricing-toggle" className="price-toggler-btn active">
                  {pricingData.toggler?.monthly_label ?? "Monthly"}
                </label>
                <label htmlFor="pricing-toggle" className="price-toggler-btn">
                  {pricingData.toggler?.yearly_label ?? "Yearly"}
                </label>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7 relative z-10">
                {pricingData.plans.map((plan, idx) => (
                  <PricingCard
                    key={idx}
                    price={plan.price}
                    yearly_price={plan.yearly_price}
                    title={plan.title}
                    is_featured={plan.is_featured}
                    offer_text={plan.offer_text}
                    button={plan.button}
                    description={plan.description}
                    features={plan.features}
                  />
                ))}
              </div>
            </div>
            <GradientBlob />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
