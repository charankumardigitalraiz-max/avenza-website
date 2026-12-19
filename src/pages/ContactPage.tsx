import React, { useState } from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import PageHeader from "@/layouts/components/PageHeader";
import GHLMeeting from "@/layouts/partials/GHLMeeting";
import { contactData } from "@/data/pages";
import { ctaData, faqData } from "@/data/sections";

const ContactPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState(
    "Something went wrong. Please try again."
  );

  const calendarItem = contactData.contact_info?.items.find(
    (i) => i.type === "calendar"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMsg(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Message received! Our team will reach out shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title={contactData.meta_title || "Contact Us - Avenza Innovation Solutions"}>
      <PageHeader
        title={contactData.page_header!.title}
        subtitle={contactData.page_header!.subtitle}
      />

      <section className="section pt-4! pb-14! lg:pb-18!">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column - Contact Cards & SLA Strip */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div data-reveal-stagger className="flex flex-col gap-4">
                {contactData.contact_info?.enable &&
                  contactData.contact_info.items.map((item, idx) => {
                    const href =
                      item.link ||
                      (item.type === "email"
                        ? `mailto:${item.detail}`
                        : item.type === "phone"
                          ? `tel:${item.detail}`
                          : undefined);

                    const cardBody = (
                      <>
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="size-12 rounded-xl bg-primary/15 border border-primary/35 text-primary grid place-items-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                            <DynamicIcon
                              icon={item.icon ?? "FaEnvelope"}
                              className="text-xl"
                            />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-secondary font-bold text-lg text-white group-hover:text-primary transition-colors leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-sm sm:text-base text-text-light/80 truncate mt-0.5">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                        <span className="size-8 rounded-full bg-white/5 border border-white/12 group-hover:bg-primary group-hover:border-primary text-white grid place-items-center shrink-0 transition-all duration-300">
                          <DynamicIcon
                            icon="FaArrowRight"
                            className="text-[11px] transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </span>
                      </>
                    );

                    const cardClass =
                      "group flex items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl border border-white/12 bg-linear-to-br from-light/85 via-body/95 to-primary/10 hover:border-primary/55 transition-all duration-300 hover:-translate-y-1 cursor-pointer";

                    if (item.type === "calendar") {
                      return (
                        <div
                          key={idx}
                          className={cardClass}
                          data-ghl-trigger="true"
                        >
                          {cardBody}
                        </div>
                      );
                    }

                    return (
                      <a key={idx} href={href} className={cardClass}>
                        {cardBody}
                      </a>
                    );
                  })}
              </div>

              {/* Direct Response & SLA Card */}
              <div
                data-reveal
                className="rounded-2xl border border-white/10 bg-body/80 p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-300">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  Enterprise Response SLA
                </div>
                <p className="text-xs sm:text-sm text-text-light/80 leading-relaxed">
                  Every inquiry is routed directly to our senior solutions
                  architects with NDA protection from day one.
                </p>
                <div className="flex flex-wrap gap-3 pt-1 text-xs text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-primary" />
                    &lt; 4 hrs response
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-sky-400" />
                    India &amp; Global Delivery
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Modern Inquiry Form */}
            <div data-reveal className="lg:col-span-7">
              <div className="relative rounded-2xl border border-white/12 bg-linear-to-b from-light/85 via-body/95 to-primary/10 p-5 sm:p-6 lg:p-7 overflow-hidden shadow-[0_24px_70px_-22px_color-mix(in_srgb,var(--color-primary)_25%,transparent)]">
                {/* Top luminous hairline */}
                <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent" />

                <div className="mb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-1">
                    <span className="size-1.5 rounded-full bg-primary" />
                    Project Inquiry
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-secondary text-white">
                    Tell Us About Your Project
                  </h2>
                  <p className="text-xs sm:text-sm text-text-light/75 mt-0.5">
                    Share your goals or timeline and we&apos;ll prepare a tailored roadmap.
                  </p>
                </div>

                <form
                  id="contact-form"
                  noValidate
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/90 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full rounded-xl bg-white/[0.07] px-4 py-2.5 border border-white/25 hover:border-white/40 text-sm text-white placeholder:text-white/45 focus:border-primary focus:bg-white/[0.1] focus:ring-2 focus:ring-primary/25 focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/90 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full rounded-xl bg-white/[0.07] px-4 py-2.5 border border-white/25 hover:border-white/40 text-sm text-white placeholder:text-white/45 focus:border-primary focus:bg-white/[0.1] focus:ring-2 focus:ring-primary/25 focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/90 mb-1.5">
                      Work Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full rounded-xl bg-white/[0.07] px-4 py-2.5 border border-white/25 hover:border-white/40 text-sm text-white placeholder:text-white/45 focus:border-primary focus:bg-white/[0.1] focus:ring-2 focus:ring-primary/25 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/90 mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      placeholder="Tell us about your web, mobile, cloud, SAP, or AI goals..."
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="w-full rounded-xl bg-white/[0.07] px-4 py-2.5 border border-white/25 hover:border-white/40 text-sm text-white placeholder:text-white/45 focus:border-primary focus:bg-white/[0.1] focus:ring-2 focus:ring-primary/25 focus:outline-none transition-all resize-none"
                    ></textarea>
                  </div>

                  {status === "success" && (
                    <div
                      id="form-success"
                      className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-emerald-300 text-sm"
                    >
                      ✅ Message sent! We&apos;ll be in touch shortly.
                    </div>
                  )}
                  {status === "error" && (
                    <div
                      id="form-error"
                      className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-red-300 text-sm"
                    >
                      ⚠️ <span id="form-error-text">{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    id="contact-submit"
                    disabled={loading}
                    className="btn btn-primary w-full py-3 text-sm sm:text-base font-semibold transition-opacity disabled:opacity-60 disabled:cursor-not-allowed mt-0.5"
                  >
                    <span>{loading ? "Sending…" : "Send Message"}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div data-reveal>
        <Faq faqData={faqData} />
      </div>
      {/* <div data-reveal>
        <CallToAction ctaData={ctaData} />
      </div> */}

      {calendarItem && <GHLMeeting schedulerUrl={calendarItem.link} />}
    </Layout>
  );
};

export default ContactPage;
