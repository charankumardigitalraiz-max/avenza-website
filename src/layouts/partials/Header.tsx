import React, { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import config from "@/config/config.json";
import menu from "@/config/menu.json";

export interface ChildNavigationLink {
  name: string;
  url: string;
}

export interface NavigationLink {
  name: string;
  url: string;
  hasChildren?: boolean;
  children?: ChildNavigationLink[];
}

interface HeaderProps {
  pathname?: string;
}

const Header: React.FC<HeaderProps> = ({ pathname = "/" }) => {
  const { main }: { main: NavigationLink[] } = menu;
  const { navigation_button, settings } = config;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`header z-50 w-full transition-all duration-300 ${
        settings.sticky_header ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } ${
        scrolled
          ? "bg-body/92! backdrop-blur-xl! border-b border-white/10 py-3! shadow-[0_10px_30px_-10px_rgba(0,0,0,0.65)]"
          : ""
      }`}
    >
      <nav className="navbar container relative z-30">
        {/* logo */}
        <div className="order-0">
          <Logo />
        </div>
        {/* navbar toggler */}
        <input id="nav-toggle" type="checkbox" className="peer hidden" />
        <label
          htmlFor="nav-toggle"
          className="order-3 cursor-pointer flex items-center lg:hidden text-white lg:order-1 bg-dark/10 backdrop-blur-lg size-12 rounded-xl justify-center"
        >
          <svg
            id="show-button"
            className="h-6 fill-current block peer-checked:hidden"
            viewBox="0 0 20 20"
          >
            <title>Menu Open</title>
            <path d="M0 3h20v2H0V3z m0 6h20v2H0V9z m0 6h20v2H0V0z"></path>
          </svg>
          <svg
            id="hide-button"
            className="h-6 fill-current hidden peer-checked:block"
            viewBox="0 0 20 20"
          >
            <title>Menu Close</title>
            <polygon
              points="11 9 22 9 22 11 11 11 11 22 9 22 9 11 -2 11 -2 9 9 9 9 -2 11 -2"
              transform="rotate(45 10 10)"
            ></polygon>
          </svg>
        </label>
        {/* /navbar toggler */}
        <ul
          id="nav-menu"
          className="navbar-nav order-3 hidden peer-checked:flex peer-checked:flex-col lg:flex w-full py-6 max-lg:mt-5 lg:order-1 lg:w-auto lg:gap-x-2 lg:py-0 xl:gap-x-8 bg-light/90 lg:bg-dark/30 backdrop-blur-lg rounded-2xl lg:rounded-full lg:corner-squircle px-6"
        >
          {main.map((menuItem) => (
            <React.Fragment key={menuItem.name}>
              {menuItem.hasChildren ? (
                <li className="nav-item nav-dropdown group relative">
                  <input
                    type="checkbox"
                    id={`submenu-${menuItem.name}`}
                    className="peer hidden lg:hidden"
                  />
                  <label
                    htmlFor={`submenu-${menuItem.name}`}
                    className={`nav-link inline-flex items-center gap-1 ${pathname.startsWith("/services") ||
                      pathname.startsWith("/features") ||
                      menuItem.children?.map(({ url }) => url).includes(pathname) ||
                      menuItem.children
                        ?.map(({ url }) => `${url}/`)
                        .includes(pathname)
                      ? "active"
                      : ""
                      }`}
                  >
                    {menuItem.name}
                    <svg className="h-4 w-4 fill-current transition-transform duration-200 group-hover:rotate-180" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </label>
                  <ul className="nav-dropdown-list hidden peer-checked:block lg:invisible lg:absolute lg:top-full lg:left-0 lg:block lg:opacity-0 lg:group-hover:visible lg:group-hover:opacity-100 lg:transition-all lg:duration-200 lg:min-w-60 lg:rounded-2xl! lg:bg-body/95! lg:backdrop-blur-xl! lg:border lg:border-white/15 lg:p-3! lg:shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
                    {menuItem.children?.map((child) => (
                      <li className="nav-dropdown-item mb-1!" key={child.url}>
                        <a
                          href={child.url}
                          aria-label={child.name}
                          className={`nav-dropdown-link block px-3! py-2! rounded-xl text-sm! font-medium! transition-colors ${pathname === `${child.url}/` ||
                            pathname === child.url
                            ? "active text-primary! bg-primary/10 font-semibold!"
                            : "text-text-light! hover:text-white! hover:bg-white/5"
                            }`}
                        >
                          {child.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item">
                  <a
                    href={menuItem.url}
                    className={`nav-link block ${pathname === `${menuItem.url}/` ||
                      pathname === menuItem.url
                      ? "active"
                      : ""
                      }`}
                  >
                    {menuItem.name}
                  </a>
                </li>
              )}
            </React.Fragment>
          ))}
          {navigation_button.enable && (
            <li className="pt-4 mt-2 border-t border-white/10 block lg:hidden">
              <a
                className="btn btn-primary rounded-md! w-full inline-flex items-center justify-center gap-2! px-5! py-3! text-sm! font-medium border border-white/20 shadow-[0_4px_20px_rgba(147,122,255,0.3)]"
                href={navigation_button.link}
                target={
                  navigation_button.link.startsWith("http") ? "_blank" : "_self"
                }
                rel={
                  navigation_button.link.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                <svg
                  className="size-3.5 shrink-0 text-white/90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{navigation_button.label}</span>
                <svg
                  className="size-3.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </li>
          )}
        </ul>
        <div className="order-1 ml-auto flex items-center md:order-2 lg:ml-0">
          {navigation_button.enable && (
            <a
              className="btn btn-primary rounded-md! hidden lg:inline-flex items-center gap-2! px-4! py-2! text-sm! font-medium border border-white/20 shadow-[0_4px_20px_rgba(147,122,255,0.3)] hover:shadow-[0_6px_28px_rgba(147,122,255,0.5)] group"
              href={navigation_button.link}
              target={
                navigation_button.link.startsWith("http") ? "_blank" : "_self"
              }
              rel={
                navigation_button.link.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              <svg
                className="size-3.5 shrink-0 text-white/90"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>{navigation_button.label}</span>
              <svg
                className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          )}
        </div>
      </nav>

      {/* expanded menu background */}
      <div className="bg-dark/50 backdrop-blur-sm -z-10" id="nav-menu-bg"></div>
    </header>
  );
};

export default Header;
