import React, { useState } from "react";
import ImageMod from "@/layouts/components/ImageMod";
import { markdownify } from "@/lib/utils/textConverter";

interface LeadGenerationProps {
  lead_generation: any;
}

const LeadGeneration: React.FC<LeadGenerationProps> = ({ lead_generation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("Something went wrong.");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setLoading(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      const json = await res.json().catch(() => ({}));

      if (res.ok && json.success) {
        setStatus("success");
        setName("");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error — please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-box py-14! xl:py-16! my-6! xl:my-8! bg-transparent pb-0">
      <div className="container-sm">
        <div className="section-container pb-20">
          <div className="section-intro centralize">
            <h2
              className="title hasHighlight"
              dangerouslySetInnerHTML={{ __html: lead_generation.title }}
            />
          </div>
          <div className="section-content">
            <div className="flex flex-col-reverse lg:flex-row gap-x-20 gap-y-10">
              <div className="lg:w-6/12">
                <h3 className="text-h5-sm font-bold mb-7">
                  {lead_generation.subtitle}
                </h3>
                <div
                  className="space-y-4"
                  dangerouslySetInnerHTML={{
                    __html: markdownify(lead_generation.content, true) as string,
                  }}
                />
                <ul className="green-tick-list [&>li]:mb-8 mt-10">
                  {lead_generation.list.map((item: string, idx: number) => (
                    <li
                      key={idx}
                      dangerouslySetInnerHTML={{
                        __html: markdownify(item) as string,
                      }}
                    />
                  ))}
                </ul>
              </div>
              <div className="lg:w-6/12">
                <div className="bg-light rounded-4xl corner-squircle p-10 xl:px-7.5 xl:py-10">
                  <ImageMod
                    src={lead_generation.image}
                    width={307}
                    height={190}
                    alt="ebook"
                    className="w-full max-w-76.75 mx-auto mb-12"
                  />
                  <form id="lead-form" noValidate onSubmit={handleSubmit}>
                    <div className="form-control">
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="form-input w-full mb-5"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        className="form-input w-full mb-5"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <button
                        type="submit"
                        id="lead-submit"
                        disabled={loading}
                        className="btn btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        <span>
                          {loading
                            ? "Submitting..."
                            : lead_generation.button?.label ||
                              "Get Free Checklist"}
                        </span>
                      </button>
                      {status === "success" && (
                        <div
                          id="lead-form-success"
                          className="mt-4 text-green-500 font-medium text-sm text-center"
                        >
                          ✅ Free Checklist requested successfully!
                        </div>
                      )}
                      {status === "error" && (
                        <div
                          id="lead-form-error"
                          className="mt-4 text-red-500 font-medium text-sm text-center"
                        >
                          ⚠️ <span id="lead-form-error-text">{errorMsg}</span>
                        </div>
                      )}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="h-px bg-linear-to-r from-transparent from-10% via-white/50 to-90% to-transparent border-0" />
    </section>
  );
};

export default LeadGeneration;
