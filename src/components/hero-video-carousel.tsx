"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type VideoSlide = {
  src: string;
  poster: string;
  label: string;
};

export function HeroVideoCarousel({ slides }: { slides: VideoSlide[] }) {
  const [active, setActive] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const slide = slides[active];

  useEffect(() => {
    void video.current?.play().catch(() => {});
  }, [active]);

  if (!slide) return null;

  const move = (direction: number) => {
    setActive((index) => (index + direction + slides.length) % slides.length);
  };

  return (
    <div
      className="hero-video-carousel"
      aria-roledescription="carousel"
      aria-label="TAERG Laundry films"
    >
      <video
        key={slide.src}
        ref={video}
        className="hero-carousel-video"
        poster={slide.poster}
        autoPlay
        muted
        loop={slides.length === 1}
        playsInline
        preload="metadata"
        aria-label={slide.label}
        onEnded={() => {
          if (slides.length > 1) move(1);
        }}
      >
        <source src={slide.src} type="video/mp4" />
      </video>
      {slides.length > 1 && (
        <div className="hero-carousel-controls">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous video"
          >
            <ChevronLeft size={20} />
          </button>
          <span aria-live="polite">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => move(1)} aria-label="Next video">
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
