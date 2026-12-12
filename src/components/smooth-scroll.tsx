"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const scroll = new Lenis({
      autoRaf: true,
      lerp: 0.14,
      allowNestedScroll: true,
      respectReducedMotion: true,
      stopInertiaOnNavigate: true,
    });
    return () => scroll.destroy();
  }, [pathname]);

  return null;
}
