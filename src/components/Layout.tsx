import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "@/partials/Footer";
import Header from "@/partials/Header";

declare global {
  interface Window {
    __initMain?: () => void;
    __initAnimations?: () => void;
    ScrollTrigger?: {
      getAll: () => Array<{ kill: () => void }>;
      refresh: () => void;
    };
  }
}

interface LayoutProps {
  title?: string;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ title, children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Hero entrance stagger
    const heroEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal-hero]"));
    heroEls.forEach((el, idx) => {
      el.classList.remove("is-visible");
      el.style.transitionDelay = `${idx * 90}ms`;
    });

    const heroTimer = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroEls.forEach((el) => el.classList.add("is-visible"));
      });
    });

    // Bidirectional scroll reveal (works scrolling down & back up)
    const staggerGroups = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal-stagger]")
    );
    staggerGroups.forEach((group) => {
      Array.from(group.children).forEach((child, idx) => {
        (child as HTMLElement).style.transitionDelay = `${idx * 90}ms`;
      });
    });

    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal], [data-reveal-stagger]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else if (
            entry.boundingClientRect.top > window.innerHeight + 40 ||
            entry.boundingClientRect.bottom < -40
          ) {
            // Only reset once completely outside the viewport to prevent edge shivering/blinking
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    revealTargets.forEach((el) => observer.observe(el));

    const timer = requestAnimationFrame(() => {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((t) => t.kill());
      }
      window.__initMain?.();
      window.__initAnimations?.();
    });

    return () => {
      cancelAnimationFrame(heroTimer);
      cancelAnimationFrame(timer);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <Header pathname={pathname} />
      <main id="main-content" className="overflow-x-clip">
        {children}
      </main>
      <Footer />
    </>
  );
};

export default Layout;
