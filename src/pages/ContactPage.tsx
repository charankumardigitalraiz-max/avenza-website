import React, { useState } from "react";
import Layout from "@/components/Layout";
import DynamicIcon from "@/helpers/DynamicIcon";
import CallToAction from "@/layouts/components/CallToAction";
import Faq from "@/layouts/components/Faq";
import PageHeader from "@/layouts/components/PageHeader";
import GHLMeeting from "@/layouts/partials/GHLMeeting";
import { contactData } from "@/data/pages";
import { ctaData, faqData } from "@/data/sections";

type FieldName = "name" | "phone" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validateField = (field: FieldName, value: string): string => {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return "";
    case "phone": {
      if (!trimmed) return "Phone number is required.";
      const digits = trimmed.replace(/\D/g, "");
      if (!/^[+\d\s\-()]+$/.test(trimmed) || digits.length < 10 || digits.length > 15) {
        return "Enter a valid phone number (10–15 digits).";
      }
      return "";
    }
    case "email":
      if (!trimmed) return "Work email is required.";
      if (!EMAIL_REGEX.test(trimmed)) return "Enter a valid email address.";
      return "";
    case "message":
      if (!trimmed) return "Project details are required.";
      if (trimmed.length < 10) return "Please enter at least 10 characters.";
      return "";
  }
};

const ContactPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState(
    "Something went wrong. Please try again."
  );

  const calendarItem = contactData.contact_info?.items.find(
    (i) => i.type === "calendar"
  );

  const handleBlur = (field: FieldName, value: string) => {
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err || undefined }));
  };

  const clearError = (field: FieldName) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateAll = (): boolean => {
    const nextErrors: FieldErrors = {};
    const fields: Record<FieldName, string> = { name, phone, email, message };
    (Object.keys(fields) as FieldName[]).forEach((field) => {
      const err = validateField(field, fields[field]);
      if (err) nextErrors[field] = err;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");

    if (!validateAll()) {
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }),
      });
      const contentType = res.headers.get("content-type") || "";
      const json = contentType.includes("application/json")
        ? await res.json().catch(() => ({}))
        : null;

      if (res.ok && json?.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setErrors({});
      } else if (json === null) {
        setStatus("error");
        setErrorMsg(
          "Mail server is unavailable. Start the Node mail server (`npm run mail`) to send emails."
        );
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
                      item.type === "phone"
                        ? `tel:${item.detail.replace(/[^\d+]/g, "")}`
                        : item.type === "email"
                          ? `mailto:${item.detail.trim()}`
                          : item.link;

                    const openEmail = (
                      e: React.MouseEvent<HTMLAnchorElement>,
                      email: string
                    ) => {
                      e.stopPropagation();
                      const clean = email.trim();
                      if (navigator.clipboard?.writeText) {
                        navigator.clipboard.writeText(clean).catch(() => {});
                      }
                      const isMobile = /Android|iPhone|iPad|iPod/i.test(
                        navigator.userAgent
                      );
                      if (!isMobile) {
                        e.preventDefault();
                        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(clean)}`;
                        window.open(gmailUrl, "_blank", "noopener,noreferrer");
                      }
                    };

                    const cardClass =
                      "group flex items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl border border-white/12 bg-linear-to-br from-light/85 via-body/95 to-primary/10 hover:border-primary/55 transition-all duration-300 hover:-translate-y-1 cursor-pointer";

                    if (item.type === "email") {
                      const emails = item.detail
                        .split(/\r?\n/)
                        .map((s) => s.trim())
                        .filter(Boolean);

                      return (
                        <div key={idx} className={cardClass}>
                          <div className="flex items-start gap-4 min-w-0">
                            <div className="size-12 rounded-xl bg-primary/15 border border-primary/35 text-primary grid place-items-center shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110">
                              <DynamicIcon
                                icon={item.icon ?? "FaEnvelope"}
                                className="text-xl"
                              />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 leading-snug">
                                {item.title}
                              </h3>
                              <div className="flex flex-col gap-1 mt-1">
                                {emails.map((email) => (
                                  <a
                                    key={email}
                                    href={`mailto:${email}`}
                                    onClick={(e) => openEmail(e, email)}
                                    className="text-sm sm:text-[15px] font-semibold text-white hover:text-primary transition-colors break-all"
                                  >
                                    {email}
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>
                          <a
                            href={`mailto:${emails[0]}`}
                            onClick={(e) => openEmail(e, emails[0])}
                            aria-label="Send email"
                            className="size-8 rounded-full bg-white/5 border border-white/12 hover:bg-primary hover:border-primary text-white grid place-items-center shrink-0 transition-all duration-300"
                          >
                            <DynamicIcon
                              icon="FaArrowRight"
                              className="text-[11px] transition-transform duration-300 group-hover:translate-x-0.5"
                            />
                          </a>
                        </div>
                      );
                    }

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
                            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50 leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-base sm:text-[17px] font-semibold text-white group-hover:text-primary transition-colors leading-snug mt-1">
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
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearError("name");
                        }}
                        onBlur={() => handleBlur("name", name)}
                        required
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-xl bg-white/[0.07] px-4 py-2.5 border text-sm text-white placeholder:text-white/45 focus:bg-white/[0.1] focus:ring-2 focus:outline-none transition-all ${
                          errors.name
                            ? "border-red-400/80 focus:border-red-400 focus:ring-red-400/25"
                            : "border-white/25 hover:border-white/40 focus:border-primary focus:ring-primary/25"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/90 mb-1.5">
                        Phone Number <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          clearError("phone");
                        }}
                        onBlur={() => handleBlur("phone", phone)}
                        required
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-xl bg-white/[0.07] px-4 py-2.5 border text-sm text-white placeholder:text-white/45 focus:bg-white/[0.1] focus:ring-2 focus:outline-none transition-all ${
                          errors.phone
                            ? "border-red-400/80 focus:border-red-400 focus:ring-red-400/25"
                            : "border-white/25 hover:border-white/40 focus:border-primary focus:ring-primary/25"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/90 mb-1.5">
                      Work Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError("email");
                      }}
                      onBlur={() => handleBlur("email", email)}
                      required
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-xl bg-white/[0.07] px-4 py-2.5 border text-sm text-white placeholder:text-white/45 focus:bg-white/[0.1] focus:ring-2 focus:outline-none transition-all ${
                        errors.email
                          ? "border-red-400/80 focus:border-red-400 focus:ring-red-400/25"
                          : "border-white/25 hover:border-white/40 focus:border-primary focus:ring-primary/25"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/90 mb-1.5">
                      Project Details <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      placeholder="Tell us about your web, mobile, cloud, SAP, or AI goals..."
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        clearError("message");
                      }}
                      onBlur={() => handleBlur("message", message)}
                      required
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full rounded-xl bg-white/[0.07] px-4 py-2.5 border text-sm text-white placeholder:text-white/45 focus:bg-white/[0.1] focus:ring-2 focus:outline-none transition-all resize-none ${
                        errors.message
                          ? "border-red-400/80 focus:border-red-400 focus:ring-red-400/25"
                          : "border-white/25 hover:border-white/40 focus:border-primary focus:ring-primary/25"
                      }`}
                    ></textarea>
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                    )}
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
