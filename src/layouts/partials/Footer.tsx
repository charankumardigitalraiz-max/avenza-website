import React, { useState } from "react";
import Logo from "@/components/Logo";
import Social from "@/components/Social";
import DynamicIcon from "@/helpers/DynamicIcon";
import config from "@/config/config.json";
import menu from "@/config/menu.json";
import social from "@/config/social.json";
import { markdownify } from "@/lib/utils/textConverter";
import type { Menu, SocialType } from "@/types";

const NAV_ICON_MAP: Record<string, string> = {
  "/": "FaHouse",
  "/about": "FaBuilding",
  "/services": "FaLayerGroup",
  "/integrations": "FaCubes",
  "/contact": "FaEnvelope",
  "/case-study": "FaBriefcase",
  "/blog": "FaNewspaper",
  "/careers": "FaUserTie",
  "/privacy-policy": "FaShieldHalved",
  "/term-and-condition": "FaFileLines",
};

const Footer: React.FC = () => {
  const {
    footer_primary,
    footer_resource,
    footer_legal,
    footer_col_1_title,
    footer_col_2_title,
    footer_col_3_title,
  } = menu as Menu;
  const { main: socialLinks } = social as SocialType;
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const phoneHref = `tel:${config.params.footer_phone.replace(/[^\d+]/g, "")}`;
  const emailAddresses = [
    config.params.footer_email?.trim(),
    config.params.footer_email_secondary?.trim(),
  ].filter(Boolean) as string[];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    config.params.footer_address.replace(/\n/g, " ")
  )}`;

  const copyEmail = (email: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
    setCopiedEmail(email);
    window.setTimeout(() => setCopiedEmail(null), 2000);
  };

  const handleEmailClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    email: string
  ) => {
    copyEmail(email);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    // On Android & iOS, let native mailto: open the Mail/Gmail app directly.
    // On desktop browsers (where mailto: often has no handler configured), open Gmail compose.
    if (!isMobile) {
      e.preventDefault();
      const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
      window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const columns = [
    { title: footer_col_1_title, items: footer_primary },
    // { title: footer_col_2_title, items: footer_resource },
    { title: footer_col_3_title, items: footer_legal },
  ];

  return (
    <footer
      className="relative overflow-hidden border-t border-primary/30 pt-12 lg:pt-14"
      style={{
        contain: "layout paint",
        background:
          "linear-gradient(165deg, color-mix(in srgb, var(--color-primary) 22%, var(--color-body)) 0%, color-mix(in srgb, var(--color-primary-light) 15%, var(--color-body)) 45%, var(--color-body) 100%)",
      }}
    >
      {/* Top luminous gradient hairline */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-primary/85 to-transparent" />

      {/* Subtle top-right ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[520px] h-[360px] -z-10"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 22%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 pb-10">
          {/* Left Brand & Social Column */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Logo />

            <p className="mt-4 text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-md">
              {config.params.footer_tagline}
            </p>

            <p className="mt-3 text-xs sm:text-sm text-white/60 leading-relaxed max-w-md">
              From rapid MVPs to mission-critical enterprise modernization, we
              partner with ambitious teams to deliver secure, high-performance
              digital products across India and global markets.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Web & Mobile", "Cloud & SAP", "AI Solutions", "Cybersecurity"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/80"
                  >
                    <span className="size-1 rounded-full bg-primary" />
                    {item}
                  </span>
                )
              )}
            </div>

            {/* <div className="mt-6">
              <Social className="social-icons" source={socialLinks} />
            </div> */}
          </div>

          {/* Right Navigation + Highlighted Contact Column */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-12 gap-x-6 gap-y-8 lg:pl-6 items-start">
            {columns.map((col, cIdx) => (
              <div key={cIdx} className="sm:col-span-3">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary pb-2.5 mb-4 border-b border-white/10">
                  {col.title}
                </h3>
                <ul className="space-y-3">
                  {col.items?.map((item) => {
                    const navIcon = NAV_ICON_MAP[item.url] || "FaArrowRight";
                    return (
                      <li key={item.url}>
                        <a
                          href={item.url}
                          className="group inline-flex items-center gap-2.5 text-sm sm:text-[15px] text-white/80 hover:text-white transition-colors"
                        >
                          <DynamicIcon
                            icon={navIcon}
                            className="text-xs sm:text-sm text-primary/75 group-hover:text-primary shrink-0 transition-colors"
                          />
                          <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                            {item.name}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* Open Right-Side Contact Column (Typography Highlight) */}
            <div className="col-span-2 sm:col-span-6">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-primary pb-2.5 mb-4 border-b border-white/10">
                Get in Touch
              </h3>

              <div className="flex flex-col gap-4">
                <a
                  href={phoneHref}
                  className="group flex items-start gap-3 transition-colors"
                >
                  <DynamicIcon
                    icon="FaPhone"
                    className="text-primary text-sm shrink-0 mt-1 group-hover:scale-110 transition-transform"
                  />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                      Call Us
                    </span>
                    <span className="block text-lg font-bold tracking-wide text-white group-hover:text-primary transition-colors">
                      {config.params.footer_phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3">
                  <DynamicIcon
                    icon="FaEnvelope"
                    className="text-primary text-sm shrink-0 mt-1"
                  />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                      Email Us
                    </span>
                    <div className="flex flex-col gap-1.5 mt-0.5">
                      {emailAddresses.map((email) => (
                        <div key={email} className="flex items-center flex-wrap gap-2">
                          <a
                            href={`mailto:${email}`}
                            onClick={(e) => handleEmailClick(e, email)}
                            className="text-sm sm:text-[15px] font-semibold text-white break-all hover:text-primary transition-colors cursor-pointer"
                          >
                            {email}
                          </a>
                          <button
                            type="button"
                            onClick={() => copyEmail(email)}
                            aria-label={`Copy ${email}`}
                            title={`Copy ${email}`}
                            className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-white/55 hover:text-primary transition-colors cursor-pointer"
                          >
                            <DynamicIcon
                              icon={copiedEmail === email ? "FaCheck" : "FaCopy"}
                              className={`text-[11px] ${copiedEmail === email ? "text-emerald-400" : ""}`}
                            />
                            {copiedEmail === email && (
                              <span className="text-emerald-400">Copied</span>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 transition-colors"
                >
                  <DynamicIcon
                    icon="FaLocationDot"
                    className="text-primary text-sm shrink-0 mt-1 group-hover:scale-110 transition-transform"
                  />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
                      Office Address
                    </span>
                    <span className="block text-sm sm:text-[15px] font-medium text-white/95 leading-relaxed whitespace-pre-line group-hover:text-primary transition-colors">
                      {config.params.footer_address}
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Back-to-Top Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p
              className="text-xs sm:text-sm text-white/60 text-center sm:text-left [&_a]:hover:underline [&_a]:underline-offset-2 [&_a]:hover:text-white [&_a]:transition-colors"
              dangerouslySetInnerHTML={{
                __html: markdownify(config.params.copyright) as string,
              }}
            />

            <div className="flex items-center justify-center sm:justify-end gap-5">
              {/* <span className="inline-flex items-center gap-2 text-xs text-emerald-300/90 font-medium">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Enterprise Systems Online
              </span> */}

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/75 hover:text-primary transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <DynamicIcon icon="FaArrowUp" className="text-[11px]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
