"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  category: string;
}

const CAROUSEL_SLIDES: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1600",
    title: "Timeless Handwoven Heritage",
    subtitle: "Explore our exquisite collection of Banarasi, Kanjeevaram & raw silk sarees.",
    ctaText: "SHOP SAREES",
    category: "Sarees",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1600",
    title: "The Festive Silhouette",
    subtitle: "Turn heads at every celebration in our opulent mirror-work lehengas.",
    ctaText: "EXPLORE FESTIVE WEAR",
    category: "Festive Wear",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=1600",
    title: "Effortless Everyday Luxury",
    subtitle: "Gotta patti work Kurtas and Anarkalis made from premium cotton-silk blends.",
    ctaText: "VIEW KURTAS",
    category: "Kurtas",
  },
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % CAROUSEL_SLIDES.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? CAROUSEL_SLIDES.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoplay, nextSlide]);

  const handleCtaClick = (category: string) => {
    window.dispatchEvent(new CustomEvent("filter_category", { detail: category }));
    const gridElement = document.getElementById("product-showcase");
    if (gridElement) {
      gridElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="relative h-[65vh] md:h-[75vh] w-full overflow-hidden bg-ivory-dark group"
      onMouseEnter={() => setIsAutoplay(false)}
      onMouseLeave={() => setIsAutoplay(true)}
    >
      {/* Slides Container */}
      <div className="relative h-full w-full">
        {CAROUSEL_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 h-full w-full transition-all duration-1000 ease-in-out ${
              index === currentIndex
                ? "opacity-100 scale-100 z-10"
                : "opacity-0 scale-105 z-0 pointer-events-none"
            }`}
          >
            {/* Slide Background Image */}
            <div className="absolute inset-0 bg-forest/20 mix-blend-multiply z-10" />
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover object-center transform transition-transform duration-[5000ms]"
              loading={index === 0 ? "eager" : "lazy"}
            />

            {/* Slide Content Box */}
            <div className="absolute inset-0 z-20 flex items-center justify-start px-6 md:px-16 lg:px-24">
              <div className="max-w-2xl bg-ivory/95 p-8 md:p-12 rounded-2xl shadow-2xl border border-forest/10 glassmorphism animate-slide-up">
                <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-forest uppercase block mb-3 font-sans">
                  NEW ARRIVALS
                </span>
                <h2 className="font-serif text-3xl md:text-5xl font-bold text-forest mb-4 leading-tight">
                  {slide.title}
                </h2>
                <p className="font-sans text-sm md:text-base text-forest/75 mb-8 leading-relaxed max-w-lg">
                  {slide.subtitle}
                </p>
                <button
                  onClick={() => handleCtaClick(slide.category)}
                  className="inline-flex items-center justify-center rounded-full bg-forest text-ivory px-6 py-3 text-xs md:text-sm font-semibold tracking-wider hover:bg-pistachio hover:text-forest transition-all duration-300 shadow-md active:scale-95 cursor-pointer"
                >
                  {slide.ctaText}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-ivory/80 text-forest hover:bg-forest hover:text-ivory opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-ivory/80 text-forest hover:bg-forest hover:text-ivory opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {CAROUSEL_SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentIndex
                ? "w-8 bg-forest"
                : "w-2 bg-forest/30 hover:bg-forest/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
