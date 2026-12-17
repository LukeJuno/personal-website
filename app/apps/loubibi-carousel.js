"use client";

import { useRef, useState } from "react";
import Image from "next/image";

const slides = [
  [{ src: "/apps/loubibi/banner.webp", width: 2000, height: 857, alt: "Loubibi: logging the little moments." }],
  [{ src: "/apps/loubibi/promo.webp", width: 1800, height: 1200, alt: "Loubibi tracks sleep, feeds, diapers and growth, suggests the next nap and is free with no ads." }],
  [
    { src: "/apps/loubibi/screens/loubibi-01.webp", width: 720, height: 1565, alt: "Know when the next nap is due." },
    { src: "/apps/loubibi/screens/loubibi-09.webp", width: 720, height: 1565, alt: "Your day on the Home Screen." },
  ],
];

export default function LoubibiCarousel() {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);

  function show(index) {
    const next = (index + slides.length) % slides.length;
    track.current.scrollTo({ left: next * track.current.clientWidth, behavior: "smooth" });
  }

  return (
    <div className="ed-carousel" role="region" aria-roledescription="carousel" aria-label="Loubibi images">
      <div
        className="ed-track"
        ref={track}
        tabIndex={0}
        onScroll={(event) => setCurrent(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
      >
        {slides.map((images, index) => (
          <div className={`ed-slide${images.length > 1 ? " ed-slide-pair" : ""}`} key={index}>
            {images.map((image) => (
              <Image key={image.src} {...image} alt={image.alt} priority={index === 0} quality={90} sizes="(max-width: 700px) 100vw, 700px" />
            ))}
          </div>
        ))}
      </div>
      <div className="ed-controls">
        <button type="button" onClick={() => show(current - 1)} aria-label="Previous image">&larr;</button>
        {slides.map((_, index) => (
          <button
            type="button"
            key={index}
            className="ed-dot"
            aria-label={`Image ${index + 1}`}
            aria-current={index === current}
            onClick={() => show(index)}
          />
        ))}
        <button type="button" onClick={() => show(current + 1)} aria-label="Next image">&rarr;</button>
      </div>
    </div>
  );
}
