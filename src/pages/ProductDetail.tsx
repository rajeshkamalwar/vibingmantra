import React, { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { PageTransition } from "../components/PageTransition";
import { ProductGallery } from "../components/ProductGallery";
import { QuantitySelector } from "../components/QuantitySelector";
import { ProductCard } from "../components/ProductCard";
import { parseStoredWishlist, readStorage, toggleWishlist, writeStorage } from "../lib/storefront";
import { Star, Heart, ShoppingBag, ArrowLeft, ChevronDown, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();

  // Local state
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(() =>
    parseStoredWishlist(readStorage(localStorage, "vibing_mantra_wishlist")).includes(slug || "")
  );
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    inside: true,
    use: false,
    ingredients: false,
    shipping: false
  });

  // Find active product
  const product = useMemo(() => {
    return products.find((p) => p.slug === slug);
  }, [slug]);

  // Find related products (same category, excluding current one)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 3);
  }, [product]);

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      addItem(product, quantity);
      navigate("/cart");
    }
  };

  const handleWishlist = () => {
    if (!product) return;
    const next = toggleWishlist(
      parseStoredWishlist(readStorage(localStorage, "vibing_mantra_wishlist")),
      product.id
    );
    writeStorage(localStorage, "vibing_mantra_wishlist", JSON.stringify(next));
    setIsWishlisted(next.includes(product.id));
  };

  if (!product) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-6 py-28 text-center">
          <h2 className="font-heading text-4xl font-bold text-cacao mb-4">Product Not Found</h2>
          <p className="text-sm text-cacao/60 mb-8">
            The ritual item you are looking for does not exist or has been removed.
          </p>
          <Link
            to="/shop"
            className="rounded-full bg-cacao text-ivory px-6 py-3 font-semibold hover:bg-clay transition"
          >
            Back to Shop
          </Link>
        </div>
      </PageTransition>
    );
  }

  // Determine if it requires the medical disclaimer
  const requiresDisclaimer =
    product.category === "Aura Kits" ||
    product.category === "Vastu Decor" ||
    product.disclaimer;

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Back Link */}
        <div className="text-left mb-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cacao/50 hover:text-rose-gold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Boutique
          </Link>
        </div>

        {/* Core Product Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 text-left mb-24">
          
          {/* Left Column: Product Gallery */}
          <div>
            <ProductGallery
              images={product.images}
              name={product.name}
              category={product.category}
            />
          </div>

          {/* Right Column: Information & checkout */}
          <div className="flex flex-col gap-6">
            
            {/* Category badge */}
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-rose-gold/15 px-3.5 py-1 text-xs font-bold tracking-widest text-clay uppercase border border-rose-gold/10">
                {product.category}
              </span>
              {product.badge && (
                <span className="rounded-full bg-marigold/15 px-3.5 py-1 text-xs font-bold tracking-widest text-marigold uppercase border border-marigold/10">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Name */}
            <h1 className="font-heading text-4xl sm:text-5xl text-cacao font-semibold leading-tight">
              {product.name}
            </h1>

            {/* Ratings & Price */}
            <div className="flex items-center gap-6 border-b border-border/40 pb-5">
              <span className="text-2xl font-bold text-cacao">
                ₹{product.price}
              </span>
              <div className="w-px h-5 bg-border/60" />
              <div className="flex items-center gap-2">
                <div className="flex items-center text-marigold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-marigold text-marigold" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-cacao/65">
                  ({product.rating} / 5 stars)
                </span>
              </div>
            </div>

            {/* Short Description */}
            <p className="font-body text-base text-cacao/75 leading-relaxed">
              {product.description}
            </p>

            {/* Disclaimer for special products */}
            {requiresDisclaimer && (
              <div className="bg-ivory/80 border border-border/80 rounded-2xl p-4 text-xs text-cacao/60 leading-relaxed flex items-start gap-2.5 shadow-inner">
                <Sparkles className="w-4 h-4 text-rose-gold shrink-0 mt-0.5" />
                <p>
                  <span className="font-bold text-cacao block mb-0.5">Ritual Wellness Note:</span>
                  This product supports ambience, mindfulness, and personal rituals. It is not intended to diagnose, treat, cure, or prevent any condition.
                </p>
              </div>
            )}

            {/* Your ritual with this product */}
            <div className="bg-blush/15 border border-rose-gold/20 rounded-2xl p-5 text-xs text-clay leading-relaxed flex items-start gap-3 shadow-sm">
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-rose-gold shrink-0 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 fill-rose-gold/10" />
              </div>
              <div className="text-left">
                <span className="font-bold text-cacao block mb-0.5">Your ritual with this product:</span>
                <p className="italic text-cacao/80">
                  {product.category.toLowerCase() === "candles" && "Light it at dusk, take three slow breaths, and let the wood-wick crackle mark the transition from active noise to complete stillness."}
                  {product.category.toLowerCase() === "bath rituals" && "Dissolve a warm cup into running water, dim the lights, and submerge for 20 minutes to soak in the mineral salts and release nerve strain."}
                  {product.category.toLowerCase() === "aura kits" && "Spritz the potion mist above your head, close your eyes to receive the droplets, and trace Palo Santo smoke to reset spatial boundaries."}
                  {product.category.toLowerCase() === "vastu decor" && "Place in northeast corners or doors, setting a silent intention for clarity, hospitality, and balance in the home."}
                </p>
              </div>
            </div>

            {/* Intention Pills */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/40 mr-2">Intention Mappings:</span>
              {product.intention.map((tag) => (
                <span key={tag} className="rounded-full bg-lavender/45 px-3.5 py-1 text-[11px] font-semibold text-cacao tracking-wide">
                  For {tag}
                </span>
              ))}
            </div>

            {/* Quantity Selector & Action Controls */}
            <div className="flex flex-col gap-4 mt-2">
              
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-cacao/45">
                  Quantity:
                </span>
                <QuantitySelector quantity={quantity} onChange={setQuantity} />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                
                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-grow rounded-full border-2 border-cacao text-cacao bg-transparent py-4 font-semibold hover:bg-cacao hover:text-ivory active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Ritual Cart
                </button>

                {/* Buy Now */}
                <button
                  onClick={handleBuyNow}
                  className="flex-grow rounded-full bg-cacao text-ivory py-4 font-semibold hover:bg-clay hover:scale-102 active:scale-[0.98] transition-all duration-300 text-sm shadow-[0_12px_30px_rgba(70,45,30,0.12)]"
                >
                  Buy It Now
                </button>

                {/* Wishlist Icon */}
                <button
                  onClick={handleWishlist}
                  className="p-4 rounded-full border border-border/80 text-cacao hover:text-rose-gold transition-colors flex items-center justify-center shrink-0 shadow-sm"
                  aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={isWishlisted}
                >
                  <Heart
                    className={`w-5 h-5 transition-colors ${
                      isWishlisted ? "fill-rose-gold text-rose-gold" : "text-cacao/50"
                    }`}
                  />
                </button>

              </div>

            </div>

            {/* Product Accordions */}
            <div className="flex flex-col border-t border-border/40 pt-4 mt-4">
              
              {/* Accordion 1: What's inside */}
              <div className="border-b border-border/40 py-4">
                <button
                  onClick={() => toggleAccordion("inside")}
                  aria-expanded={openAccordions.inside}
                  className="w-full flex items-center justify-between font-heading text-lg font-bold text-cacao hover:text-rose-gold transition-colors text-left"
                >
                  <span>What's Inside</span>
                  <ChevronDown
                    className={`w-4 h-4 text-cacao/45 transition-transform duration-200 ${
                      openAccordions.inside ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAccordions.inside && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <ul className="pl-5 list-disc text-xs text-cacao/70 leading-relaxed font-body mt-3 flex flex-col gap-2">
                        {product.includes.map((inc, i) => (
                          <li key={i}>{inc}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 2: How to use */}
              <div className="border-b border-border/40 py-4">
                <button
                  onClick={() => toggleAccordion("use")}
                  aria-expanded={openAccordions.use}
                  className="w-full flex items-center justify-between font-heading text-lg font-bold text-cacao hover:text-rose-gold transition-colors text-left"
                >
                  <span>How to Use</span>
                  <ChevronDown
                    className={`w-4 h-4 text-cacao/45 transition-transform duration-200 ${
                      openAccordions.use ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAccordions.use && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <ol className="pl-5 list-decimal text-xs text-cacao/70 leading-relaxed font-body mt-3 flex flex-col gap-2">
                        {product.howToUse.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 3: Ingredients / Materials */}
              {product.ingredients && (
                <div className="border-b border-border/40 py-4">
                  <button
                    onClick={() => toggleAccordion("ingredients")}
                    aria-expanded={openAccordions.ingredients}
                    className="w-full flex items-center justify-between font-heading text-lg font-bold text-cacao hover:text-rose-gold transition-colors text-left"
                  >
                    <span>Ingredients & Materials</span>
                    <ChevronDown
                      className={`w-4 h-4 text-cacao/45 transition-transform duration-200 ${
                        openAccordions.ingredients ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openAccordions.ingredients && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-cacao/70 leading-relaxed font-body mt-3">
                          {product.ingredients}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Accordion 4: Shipping & Returns */}
              <div className="border-b border-border/40 py-4">
                <button
                  onClick={() => toggleAccordion("shipping")}
                  aria-expanded={openAccordions.shipping}
                  className="w-full flex items-center justify-between font-heading text-lg font-bold text-cacao hover:text-rose-gold transition-colors text-left"
                >
                  <span>Shipping & Returns</span>
                  <ChevronDown
                    className={`w-4 h-4 text-cacao/45 transition-transform duration-200 ${
                      openAccordions.shipping ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {openAccordions.shipping && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="text-xs text-cacao/70 leading-relaxed font-body mt-3 flex flex-col gap-2">
                        <p>
                          <strong>Domestic Dispatch:</strong> Dispatched in 24–48 hours from our Mumbai studio. Delivered in 3–5 working days nationwide.
                        </p>
                        <p>
                          <strong>Shipping charges:</strong> Flat shipping fee of ₹99 applies below ₹1499. Orders above ₹1499 receive free automatic priority shipping.
                        </p>
                        <p>
                          <strong>Safe Transit Guarantee:</strong> Glass apothecary containers are bubble wrapped sustainably. If items arrive damaged during transit, we dispatch replacements immediately at no cost.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>

        {/* Related Products: Complete your ritual */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-border/60 pt-20 text-left">
            <div className="flex flex-col gap-2 mb-10">
              <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/40">
                Aligned Parings
              </span>
              <h2 className="font-heading text-3xl font-semibold text-cacao">
                Complete your ritual
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        )}

      </div>
    </PageTransition>
  );
};
