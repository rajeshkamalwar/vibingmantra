import React from "react";
import { Sparkles, Trash2 } from "lucide-react";

interface FilterSidebarProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  selectedIntention: string;
  onSelectIntention: (intention: string) => void;
  maxPrice: number;
  onChangeMaxPrice: (price: number) => void;
  onClearFilters: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedIntention,
  onSelectIntention,
  maxPrice,
  onChangeMaxPrice,
  onClearFilters
}) => {
  const categories = [
    { name: "All Products", value: "" },
    { name: "Candles", value: "Candles" },
    { name: "Bath Rituals", value: "Bath Rituals" },
    { name: "Aura Kits", value: "Aura Kits" },
    { name: "Vastu Decor", value: "Vastu Decor" },
    { name: "Gift Boxes", value: "Gift Boxes" }
  ];

  const intentions = [
    { name: "All Intentions", value: "" },
    { name: "Calm", value: "Calm" },
    { name: "Love", value: "Love" },
    { name: "Protection", value: "Protection" },
    { name: "Abundance", value: "Abundance" },
    { name: "Focus", value: "Focus" },
    { name: "Sleep", value: "Sleep" },
    { name: "Cleansing", value: "Cleansing" },
    { name: "New Beginnings", value: "New Beginnings" }
  ];

  const activeFiltersCount =
    (selectedCategory ? 1 : 0) +
    (selectedIntention ? 1 : 0) +
    (maxPrice < 2500 ? 1 : 0);

  return (
    <div className="flex flex-col gap-8 w-full text-left bg-white/70 backdrop-blur-xl p-6 rounded-[2.25rem] border border-white/60 shadow-[0_15px_40px_rgba(70,45,30,0.03)]">
      
      {/* Title & Clear Action */}
      <div className="flex items-center justify-between border-b border-border/40 pb-4">
        <h3 className="font-heading text-xl font-medium text-cacao flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-rose-gold" />
          Filter Rituals
        </h3>
        {activeFiltersCount > 0 && (
          <button
            onClick={onClearFilters}
            className="text-xs text-clay font-bold hover:text-cacao flex items-center gap-1 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Reset ({activeFiltersCount})
          </button>
        )}
      </div>

      {/* Category Section */}
      <div className="flex flex-col gap-3">
        <span className="text-[9px] uppercase font-bold tracking-widest text-cacao/40 block">
          Collection
        </span>
        <div className="flex flex-col gap-1.5">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.value)}
                className={`text-sm font-semibold tracking-wide py-2 px-4 rounded-full text-left transition-all ${
                  isSelected
                    ? "bg-sandalwood/20 text-clay font-bold scale-102 pl-5"
                    : "text-cacao/75 hover:bg-ivory hover:text-cacao pl-4"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Intention Section */}
      <div className="flex flex-col gap-3">
        <span className="text-[9px] uppercase font-bold tracking-widest text-cacao/40 block">
          Ritual Intention
        </span>
        <div className="flex flex-wrap gap-2">
          {intentions.map((intent) => {
            const isSelected = selectedIntention === intent.value;
            return (
              <button
                key={intent.name}
                onClick={() => onSelectIntention(intent.value)}
                className={`text-xs font-semibold tracking-wide py-2 px-3 rounded-full border transition-all ${
                  isSelected
                    ? "bg-blush border-rose-gold/40 text-clay font-bold shadow-sm scale-105"
                    : "border-border/60 bg-white hover:border-sandalwood text-cacao/70"
                }`}
              >
                {intent.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider Section */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/40">
            Maximum Price
          </span>
          <span className="text-xs font-bold text-cacao">
            ₹{maxPrice}
          </span>
        </div>
        <input
          type="range"
          aria-label="Maximum product price"
          min="500"
          max="2500"
          step="50"
          value={maxPrice}
          onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
          className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-rose-gold"
        />
        <div className="flex justify-between text-[10px] text-cacao/30 font-bold">
          <span>₹500</span>
          <span>₹2500</span>
        </div>
      </div>

      {/* Trust Badge inside filters */}
      <div className="bg-ivory/60 border border-border/40 rounded-2xl p-4 text-[11px] text-cacao/60 leading-relaxed">
        <span className="font-semibold text-cacao block mb-1">Ritual Disclaimer</span>
        Vibing Mantra items support atmospheric calm, space cleansing, and focus rituals. They are not medical replacements.
      </div>

    </div>
  );
};
