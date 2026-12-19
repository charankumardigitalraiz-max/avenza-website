import React from "react";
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const columns = [
    { title: footer_col_1_title, items: footer_primary },
    { title: footer_col_2_title, items: footer_resource },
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
          {/* Left Brand, Contact & Social Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Logo />

            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-md">
              {config.params.footer_tagline}
            </p>

            {/* Clean Direct Contact Links */}
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={`mailto:${config.params.footer_email}`}
                className="group inline-flex items-center gap-2.5 text-sm sm:text-[15px] text-white/85 hover:text-white transition-colors"
              >
                <DynamicIcon
                  icon="FaEnvelope"
                  className="text-primary text-sm shrink-0 group-hover:scale-110 transition-transform"
                />
                <span>{config.params.footer_email}</span>
              </a>

              <a
                href={`tel:${config.params.footer_phone}`}
                className="group inline-flex items-center gap-2.5 text-sm sm:text-[15px] text-white/85 hover:text-white transition-colors"
              >
                <DynamicIcon
                  icon="FaPhone"
                  className="text-primary text-sm shrink-0 group-hover:scale-110 transition-transform"
                />
                <span>{config.params.footer_phone}</span>
              </a>
            </div>

            <div className="mt-6">
              <Social className="social-icons" source={socialLinks} />
            </div>
          </div>

          {/* Right Open 3-Column Icon Navigation */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 lg:pl-6">
            {columns.map((col, cIdx) => (
              <div key={cIdx} className="last:col-span-2 sm:last:col-span-1">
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
          </div>
        </div>
      </div>

      {/* Bottom Legal & Back-to-Top Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p
              className="text-xs sm:text-sm text-white/60 text-center sm:text-left"
              dangerouslySetInnerHTML={{
                __html: markdownify(config.params.copyright) as string,
              }}
            />

            <div className="flex items-center justify-center sm:justify-end gap-5">
              <span className="inline-flex items-center gap-2 text-xs text-emerald-300/90 font-medium">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Enterprise Systems Online
              </span>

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
