"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Animate the incoming page section and each following section on first entry.
// Content is visible before JavaScript loads and when reduced motion is enabled.
export function PageTransitions() {
  const pathname = usePathname();

  useEffect(() => {
    const main = document.getElementById("main");
    if (!main) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Set<Animation>();
    let observer: IntersectionObserver | undefined;

    function stop() {
      observer?.disconnect();
      for (const animation of active) animation.cancel();
      active.clear();
    }

    function observe() {
      stop();
      if (preference.matches || !main) return;

      observer = new IntersectionObserver((entries, current) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          current.unobserve(entry.target);
          const animation = entry.target.animate(
            [
              { translate: "0 14px" },
              { translate: "0 0" },
            ],
            { duration: 420, easing: "cubic-bezier(0.2, 0.7, 0.25, 1)" },
          );
          active.add(animation);
          animation.onfinish = () => active.delete(animation);
        }
      });

      const sections = main.querySelectorAll(
        ":scope > section, :scope > article > header, .article-content > h2, .article-faqs, .article-end",
      );
      for (const section of sections) observer.observe(section);
    }

    observe();
    preference.addEventListener("change", observe);
    return () => {
      preference.removeEventListener("change", observe);
      stop();
    };
  }, [pathname]);

  return null;
}

