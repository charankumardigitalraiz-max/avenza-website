import React from "react";
import ImageMod from "@/components/ImageMod";
import { markdownify } from "@/lib/utils/textConverter";

interface CallToActionProps {
  call_to_action: {
    data: {
      enable: boolean;
      image: string;
      title: string;
      description: string;
      button: {
        enable: boolean;
        label: string;
        link: string;
      };
    };
  };
}

const CallToAction: React.FC<CallToActionProps> = ({ call_to_action }) => {
  if (!call_to_action?.data?.enable) return null;

  return (
    <section className="mb-28">
      <div className="container">
        <div className="rounded-xl bg-light px-4 py-16 xl:p-20">
          <div className="row items-center justify-between">
            <div className="mb-10 md:col-5 lg:col-4 md:order-2 md:mb-0">
              <ImageMod
                className="w-full"
                src={call_to_action.data.image}
                width={392}
                height={390}
                alt="cta-image"
                format="webp"
              />
            </div>
            <div className="md:col-7 md:order-1">
              <h2
                dangerouslySetInnerHTML={{
                  __html: markdownify(call_to_action.data.title) as string,
                }}
                className="mb-2"
              />
              <p
                dangerouslySetInnerHTML={{
                  __html: markdownify(call_to_action.data.description) as string,
                }}
                className="mb-6"
              />
              {call_to_action.data.button.enable && (
                <a
                  className="btn btn-primary"
                  href={call_to_action.data.button.link}
                >
                  {call_to_action.data.button.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
