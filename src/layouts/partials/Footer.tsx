import React from "react";
import Logo from "@/components/Logo";
import Social from "@/components/Social";
import config from "@/config/config.json";
import menu from "@/config/menu.json";
import social from "@/config/social.json";
import { markdownify } from "@/lib/utils/textConverter";
import type { Menu, SocialType } from "@/types";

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

  return (
    <footer
      className="relative overflow-hidden border-t border-primary/25 pt-10 lg:pt-12"
      style={{
        contain: "layout paint",
        background:
          "linear-gradient(180deg, color-mix(in srgb, var(--color-primary) 10%, var(--color-body)) 0%, var(--color-body) 65%)",
      }}
    >
      {/* Top luminous primary hairline */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 pb-8">
          {/* Left Brand & Direct Contact Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Logo />

            <p className="mt-5 text-sm sm:text-base text-text-light/80 leading-relaxed max-w-md">
              {config.params.footer_tagline}
            </p>

            {/* Availability Status Pill */}
            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-xs font-medium text-emerald-300">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              Accepting New Enterprise Projects
            </div>

            {/* Direct Contact Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${config.params.footer_email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/12 hover:border-primary/60 hover:bg-primary/15 text-xs sm:text-sm text-white/90 transition-all duration-300"
              >
                <svg
                  className="size-4 text-primary shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>{config.params.footer_email}</span>
              </a>

              <a
                href={`tel:${config.params.footer_phone}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/12 hover:border-primary/60 hover:bg-primary/15 text-xs sm:text-sm text-white/90 transition-all duration-300"
              >
                <svg
                  className="size-4 text-primary shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>{config.params.footer_phone}</span>
              </a>
            </div>
          </div>

          {/* Right 3-Column Navigation Directory */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-6">
            {[
              { title: footer_col_1_title, items: footer_primary },
              { title: footer_col_2_title, items: footer_resource },
              { title: footer_col_3_title, items: footer_legal },
            ].map((col, cIdx) => (
              <div key={cIdx}>
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3.5">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.items?.map((item) => (
                    <li key={item.url}>
                      <a
                        href={item.url}
                        className="group inline-flex items-center gap-1.5 text-sm text-text-light/80 hover:text-white transition-colors"
                      >
                        <span className="size-1 rounded-full bg-primary/0 group-hover:bg-primary transition-colors" />
                        <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                          {item.name}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal & Social Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container py-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <p
              className="text-xs sm:text-sm text-text-dark"
              dangerouslySetInnerHTML={{
                __html: markdownify(config.params.copyright) as string,
              }}
            />

            <div className="flex items-center justify-between sm:justify-end gap-5">
              <Social className="social-icons" source={socialLinks} />

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/12 hover:border-primary/60 hover:bg-primary/15 text-xs font-medium text-white/80 hover:text-white transition-all cursor-pointer"
              >
                <span>Top</span>
                <span>↑</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightweight ambient bottom glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 w-[780px] h-[360px] -translate-x-1/2 translate-y-1/2 -z-10"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-primary) 28%, transparent) 0%, transparent 72%)",
        }}
      ></div>
    </footer>
  );
};

export default Footer;
