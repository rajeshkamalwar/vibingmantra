import React, { useState, useEffect } from "react";
import { Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { imageAssets } from "../data/imageAssets";
import logo from "../assets/logo.png";

export const HeroProductVisual: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      image: imageAssets.hero,
      tag: "Ritual Collection",
      title: "Signature Wellness Drops"
    },
    {
      image: imageAssets.lifestyle.candleRitual,
      tag: "Scent & Stillness",
      title: "Soy Wood-Wick Candles"
    },
    {
      image: imageAssets.lifestyle.bathRitual,
      tag: "Mineral Sea Soak",
      title: "Rose Quartz Bath Salts"
    },
    {
      image: imageAssets.lifestyle.auraKit,
      tag: "Aura Clear Mist",
      title: "Atmospheric Reset Kits"
    },
    {
      image: imageAssets.lifestyle.vastuHome,
      tag: "Spatial Alignment",
      title: "Auspicious Vastu Decor"
    }
  ];

  // Auto scroll every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full aspect-[4/3] md:max-w-full mx-auto select-none flex items-center justify-center p-2">
      
      {/* Background decorations: Lotus, Moons & Sparkles */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none flex items-center justify-center scale-105">
        <svg viewBox="0 0 200 200" className="w-full h-full stroke-cacao" strokeWidth="0.3" fill="none">
          <circle cx="100" cy="100" r="90" strokeDasharray="4 4" />
          <circle cx="100" cy="100" r="60" />
          {/* Moon phases */}
          <path d="M100 12 L100 18" />
          <path d="M100 182 L100 188" />
          <path d="M12 100 L18 100" />
          <path d="M182 100 L188 100" />
          {/* Subtle lotus outline */}
          <path d="M100 65 C85 60 70 70 75 90 C80 110 100 135 100 135 C100 135 120 110 125 90 C130 70 115 60 100 65 Z" />
        </svg>
      </div>

      {/* Floating Sparkles and Gold Dust */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-1/6 left-1/10 animate-[bounce_4s_infinite_ease-in-out]">
          <Sparkles className="w-4 h-4 text-rose-gold/60" />
        </div>
        <div className="absolute bottom-1/5 right-1/10 animate-[bounce_5s_infinite_ease-in-out_1s]">
          <Sparkles className="w-5 h-5 text-marigold/50" />
        </div>
      </div>

      {/* The Luxury Composition Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="relative z-20 w-full h-full rounded-[3.5rem] bg-white/60 backdrop-blur-2xl border border-white/60 shadow-[0_30px_90px_rgba(90,60,40,0.14)] p-6 md:p-8 flex flex-col justify-between overflow-hidden group"
      >
        {/* Card corner gold lines */}
        <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-rose-gold/30 rounded-tl-xl" />
        <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-rose-gold/30 rounded-tr-xl" />
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-rose-gold/30 rounded-bl-xl" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-rose-gold/30 rounded-br-xl" />

        {/* Ambient Gradient Background in the Card */}
        <div className="absolute inset-0 bg-gradient-to-tr from-moon/10 via-lotus/5 to-sage/5 opacity-80 z-0 pointer-events-none" />

        {/* Center Container for the Hero Image Slider */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center mt-2 flex-grow">
          <div className="relative w-full aspect-[16/10] rounded-[2.5rem] overflow-hidden border border-border/40 shadow-md">
            
            {/* Slide Images */}
            <AnimatePresence mode="wait">
              <motion.img
                key={activeIndex}
                src={slides[activeIndex].image}
                alt={slides[activeIndex].title}
                initial={{ opacity: 0, scale: 1.03, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover absolute inset-0"
              />
            </AnimatePresence>

            {/* Shimmer overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/15 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1500 ease-in-out pointer-events-none" />

            {/* Slider Navigation Arrows (Overlay) */}
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between z-35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-full bg-white/90 backdrop-blur border border-border/40 text-cacao hover:text-rose-gold hover:scale-105 active:scale-95 transition-all shadow pointer-events-auto cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-full bg-white/90 backdrop-blur border border-border/40 text-cacao hover:text-rose-gold hover:scale-105 active:scale-95 transition-all shadow pointer-events-auto cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Slide Info Pill overlay (Bottom-Left) */}
            <div className="absolute bottom-4 left-4 z-30 bg-cacao/85 backdrop-blur-md border border-white/10 rounded-2xl py-2.5 px-4 text-left">
              <span className="text-[8px] uppercase tracking-widest text-rose-gold/90 font-bold block mb-0.5">
                {slides[activeIndex].tag}
              </span>
              <span className="text-xs font-semibold text-ivory tracking-wide">
                {slides[activeIndex].title}
              </span>
            </div>

            {/* Slider Dots indicators (Bottom-Right) */}
            <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex ? "w-4 bg-white" : "w-1.5 bg-white/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>
          
          {/* Subtle Tagline */}
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur border border-border/40 rounded-full px-5 py-2 shadow-sm mt-5">
            <Sparkles className="w-3.5 h-3.5 text-rose-gold animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/75">
              Hand-Poured & Charge-Infused Rituals
            </span>
          </div>
        </div>

        {/* Bottom Logo Detail inside visual */}
        <div className="text-center mt-4 relative z-10 flex items-center justify-center gap-2 shrink-0">
          <img
            src={logo}
            alt="Vibing Mantra Logo"
            className="h-8 w-auto object-contain mix-blend-multiply"
          />
          <span className="text-[9px] font-bold text-cacao/30 uppercase tracking-widest">Est. 2026</span>
        </div>

      </motion.div>

      {/* Floating Badges with absolute coordinates and delay triggers */}
      
      {/* 1. Aura Cleansing Kit */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute top-[8%] left-[-4%] z-30 flex items-center gap-3 bg-white/90 backdrop-blur border border-border rounded-2xl px-4 py-3 shadow-[0_12px_30px_rgba(70,45,30,0.08)]"
      >
        <div className="w-8 h-8 rounded-full bg-lavender/40 flex items-center justify-center text-lavender font-bold text-xs">
          A
        </div>
        <div>
          <h4 className="text-xs font-bold text-cacao">Aura Cleansing Kit</h4>
          <span className="text-[9px] font-semibold text-cacao/50 uppercase tracking-widest">Alignment mist</span>
        </div>
      </motion.div>

      {/* 2. Hand-poured Candles */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-[10%] left-[-8%] z-30 flex items-center gap-3 bg-white/90 backdrop-blur border border-border rounded-2xl px-4 py-3 shadow-[0_12px_30px_rgba(70,45,30,0.08)]"
      >
        <div className="w-8 h-8 rounded-full bg-sandalwood/40 flex items-center justify-center text-clay font-bold text-xs">
          C
        </div>
        <div>
          <h4 className="text-xs font-bold text-cacao">Hand-poured Candles</h4>
          <span className="text-[9px] font-semibold text-cacao/50 uppercase tracking-widest">Pure soy wax</span>
        </div>
      </motion.div>

      {/* 3. Vastu Decor Picks */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        className="absolute top-[20%] right-[-6%] z-30 flex items-center gap-3 bg-white/90 backdrop-blur border border-border rounded-2xl px-4 py-3 shadow-[0_12px_30px_rgba(70,45,30,0.08)]"
      >
        <div className="w-8 h-8 rounded-full bg-marigold/40 flex items-center justify-center text-marigold font-bold text-xs">
          V
        </div>
        <div>
          <h4 className="text-xs font-bold text-cacao">Vastu Decor Picks</h4>
          <span className="text-[9px] font-semibold text-cacao/50 uppercase tracking-widest">Auspicious flow</span>
        </div>
      </motion.div>

    </div>
  );
};
