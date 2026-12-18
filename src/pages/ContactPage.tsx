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

      <section className="section pt-0">
        <div className="container">
          <div className="row g-7 max-lg:gap-5">
            {/* Left Column - Contact Cards */}
            <div className="col-12 lg:col-5">
              <div className="flex flex-col gap-5">
                {contactData.contact_info?.enable &&
                  contactData.contact_info.items.map((item, idx) => {
                    const href =
                      item.link ||
                      (item.type === "email"
                        ? `mailto:${item.detail}`
                        : item.type === "phone"
                          ? `tel:${item.detail}`
                          : undefined);

                    if (item.type === "calendar") {
                      return (
                        <div
                          key={idx}
                          className="flex flex-col gap-5 p-7 md:p-8 bg-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-all duration-300 ring-1 ring-white/10 hover:ring-primary/50 group hover:scale-[1.02]"
                          data-ghl-trigger="true"
                        >
                          <div className="w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                            <DynamicIcon
                              icon={item.icon ?? ""}
                              className="w-10 h-10 text-white"
                            />
                          </div>
                          <div className="flex flex-col gap-3">
                            <h3 className="font-secondary font-bold text-2xl text-white">
                              {item.title}
                            </h3>
                            <p className="text-text text-lg">{item.detail}</p>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <a
                        key={idx}
                        href={href}
                        className="flex flex-col gap-5 p-7 md:p-8 bg-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-all duration-300 ring-1 ring-white/10 hover:ring-primary/50 group hover:scale-[1.02]"
                      >
                        <div className="w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                          <DynamicIcon
                            icon={item.icon ?? ""}
                            className="w-10 h-10 text-white"
                          />
                        </div>
                        <div className="flex flex-col gap-3">
                          <h3 className="font-secondary font-bold text-2xl text-white">
                            {item.title}
                          </h3>
                          <p className="text-text text-lg">{item.detail}</p>
                        </div>
                      </a>
                    );
                  })}
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="col-12 lg:col-7">
              <div className="p-8 md:p-10 bg-white/5 rounded-2xl">
                <form
                  id="contact-form"
                  noValidate
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-10"
                >
                  <div className="flex flex-col gap-5">
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full rounded-full bg-white/5 backdrop-blur-[44px] px-8 py-5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-full bg-white/5 backdrop-blur-[44px] px-8 py-5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full rounded-full bg-white/5 backdrop-blur-[44px] px-8 py-5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <textarea
                        name="message"
                        placeholder="Write your message..."
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        className="w-full rounded-[20px] bg-white/5 backdrop-blur-[44px] px-8 py-5 border border-border text-white placeholder:text-text-dark focus:border-primary focus:outline-none transition-colors resize-none"
                      ></textarea>
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    {status === "success" && (
                      <div
                        id="form-success"
                        className="rounded-2xl bg-green-500/10 border border-green-500/30 px-6 py-4 text-green-400 text-base"
                      >
                        ✅ Message sent! We'll be in touch shortly.
                      </div>
                    )}
                    {status === "error" && (
                      <div
                        id="form-error"
                        className="rounded-2xl bg-red-500/10 border border-red-500/30 px-6 py-4 text-red-400 text-base"
                      >
                        ⚠️ <span id="form-error-text">{errorMsg}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      id="contact-submit"
                      disabled={loading}
                      className="btn btn-primary w-full py-4 text-lg font-medium transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <span>{loading ? "Sending…" : "Send Message"}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Faq faqData={faqData} />
      <CallToAction ctaData={ctaData} />

      {calendarItem && <GHLMeeting schedulerUrl={calendarItem.link} />}
    </Layout>
  );
};

export default ContactPage;
