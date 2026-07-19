import React, { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { parseStoredWishlist, readStorage, toggleWishlist, writeStorage } from "../lib/storefront";
import { ImageWithFallback } from "./ImageWithFallback";
import { Heart, Star, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(() =>
    parseStoredWishlist(readStorage(localStorage, "vibing_mantra_wishlist")).includes(product.id)
  );
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    
    // microinteraction success glow
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = toggleWishlist(
      parseStoredWishlist(readStorage(localStorage, "vibing_mantra_wishlist")),
      product.id
    );
    writeStorage(localStorage, "vibing_mantra_wishlist", JSON.stringify(next));
    setIsWishlisted(next.includes(product.id));
  };

  // Poetic sub-label mapping based on product id
  const getSubLabel = (id: string) => {
    switch (id) {
      case "moonlit-sandalwood-candle":
        return "For Calm & Sleep";
      case "sunflower-candle":
        return "Warmth & Sunshine";
      case "rose-quartz-bath-salt-jar":
        return "Heart Chakra Open";
      case "aura-glow-potion-kit":
        return "Atmospheric Reset";
      case "chakra-wall-decor":
        return "Positive Room Vibe";
      case "blue-dreamcatcher":
        return "Calming Dream Vibe";
      case "golden-7-horses":
        return "Power & Progress";
      case "protection-energy-kit":
        return "Auric Shielding";
      case "abundance-candle-ritual-box":
        return "Manifest Intention";
      case "himalayan-calm-bath-soak":
        return "Nerve Stillness";
      case "laughing-buddha-statue":
        return "Joy & Abundance";
      case "gemstone-brass-peacock":
        return "Royal Luck & Charm";
      default:
        return "Mindful Daily Practice";
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)" }
      }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative bg-ivory/40 rounded-[2.25rem] border border-border/30 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 luxury-shadow hover:shadow-[0_30px_70px_rgba(70,45,30,0.12)] hover:border-rose-gold/45 ${
        added ? "ring-2 ring-sage/50" : ""
      }`}
    >
      <Link to={`/product/${product.slug}`} className="block h-full flex flex-col justify-between flex-grow">
        
        {/* Image Area */}
        <div className="aspect-[4/5] bg-gradient-to-br from-moon via-sand to-blush/20 relative overflow-hidden shrink-0">
          
          {/* Main Badge */}
          {product.badge && (
            <span className="absolute top-5 left-5 z-10 rounded-full bg-white/80 backdrop-blur-md px-3.5 py-1 text-[9px] uppercase font-bold tracking-widest text-clay border border-white/60 shadow-sm select-none">
              {product.badge}
            </span>
          )}

          {/* Intention tag sub-label (Right aligned) */}
          <span className="absolute top-5 right-5 z-10 rounded-full bg-cacao/75 backdrop-blur-md px-3.5 py-1 text-[9px] uppercase font-bold tracking-widest text-ivory select-none">
            {getSubLabel(product.id)}
          </span>

          {/* Wishlist Button (Hidden by default on desktop, fades in on hover) */}
          <button
            onClick={handleWishlist}
            className="absolute bottom-5 right-5 z-10 p-3 rounded-full bg-white/95 backdrop-blur border border-border/40 text-cacao hover:text-rose-gold hover:scale-110 active:scale-90 transition-all duration-300 md:opacity-0 md:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 shadow-sm"
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={isWishlisted}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isWishlisted ? "fill-rose-gold text-rose-gold" : "text-cacao/60"
              }`}
            />
          </button>

          {/* Product Image with Hover Zoom */}
          <div className="w-full h-full">
            <ImageWithFallback
              src={product.images[0]}
              alt={product.name}
              category={product.category}
              className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-1000 ease-out"
            />
          </div>

          {/* Golden Ambient Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-cacao/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Desktop Hover Quick Add Slide-up Panel */}
          <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-white/90 via-white/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1] hidden md:flex items-center justify-center z-15">
            <button
              onClick={handleAddToCart}
              className={`w-full rounded-full py-3.5 px-6 font-semibold text-xs tracking-wider uppercase shadow-md transition-all duration-300 flex items-center justify-center gap-2 btn-shine-sweep ${
                added
                  ? "bg-sage text-cacao"
                  : "bg-cacao text-ivory hover:bg-clay hover:scale-[1.02] active:scale-[0.98]"
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              {added ? "Added to Cart" : "Quick Add"}
            </button>
          </div>

        </div>

        {/* Content Area */}
        <div className="p-6 flex flex-col justify-between flex-grow">
          <div>
            {/* Category label */}
            <span className="text-[9px] uppercase font-bold tracking-widest text-cacao/40 block mb-1">
              {product.category}
            </span>

            {/* Name */}
            <h3 className="font-heading text-2xl text-cacao group-hover:text-rose-gold transition-colors duration-300 line-clamp-1 mb-2 font-medium">
              {product.name}
            </h3>

            {/* Rating & Price */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-marigold-soft">
                  <Star className="w-3.5 h-3.5 fill-marigold-soft text-marigold-soft" />
                </div>
                <span className="text-xs font-semibold text-cacao/55 font-body">
                  {product.rating}
                </span>
              </div>
              <span className="font-heading text-lg font-bold text-cacao">
                ₹{product.price}
              </span>
            </div>
          </div>

          {/* Mobile Always-Visible Add to Cart button */}
          <div className="md:hidden mt-2">
            <button
              onClick={handleAddToCart}
              className={`w-full rounded-full py-3.5 font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-300 shadow-sm ${
                added ? "bg-sage text-cacao" : "bg-cacao text-ivory"
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              {added ? "Added" : "Add to Cart"}
            </button>
          </div>

        </div>

      </Link>
    </motion.div>
  );
};
