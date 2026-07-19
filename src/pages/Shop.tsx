import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import { PageTransition } from "../components/PageTransition";
import { ProductCard } from "../components/ProductCard";
import { FilterSidebar } from "../components/FilterSidebar";
import { matchesProductSearch } from "../lib/storefront";
import { SlidersHorizontal, ArrowUpDown, X, Sparkles, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedIntention = searchParams.get("intention") || "";
  const searchTerm = searchParams.get("q") || "";

  // State
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<number>(2500);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  const setQueryFilter = (key: "intention" | "q", value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSelectedCategory("");
    setSearchParams(new URLSearchParams(), { replace: true });
    setMaxPrice(2500);
  };

  // Filtered & Sorted Products
  const processedProducts = useMemo(() => {
    let result = [...products];

    result = result.filter((product) => matchesProductSearch(product, searchTerm));

    // Filter by Category
    if (selectedCategory) {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by Intention
    if (selectedIntention) {
      result = result.filter((p) =>
        p.intention.some((i) => i.toLowerCase() === selectedIntention.toLowerCase())
      );
    }

    // Filter by Price
    result = result.filter((p) => p.price <= maxPrice);

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        // simple simulation (some products marked as new)
        result.sort((a, b) => (b.badge === "New Moon Drop" ? 1 : 0) - (a.badge === "New Moon Drop" ? 1 : 0));
        break;
      default:
        // featured / default order
        break;
    }

    return result;
  }, [searchTerm, selectedCategory, selectedIntention, maxPrice, sortBy]);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Header Block */}
        <div className="text-left mb-12 flex flex-col gap-2">
          <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
            Vibing Mantra Boutique
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium tracking-tight">
            Shop rituals for your body, aura, and home.
          </h1>
          <p className="font-body text-base text-cacao/65 max-w-xl leading-relaxed mt-1">
            Explore candles, bath salts, aura kits, and vastu decor designed for intentional living.
          </p>
        </div>

        {/* Toolbar row (search, mobile filters trigger & sorting) */}
        <div className="flex flex-wrap items-center justify-between border-b border-border/40 pb-6 mb-10 gap-4">
          <label className="relative w-full lg:w-80" htmlFor="search-products">
            <span className="sr-only">Search products</span>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-cacao/45" />
            <input
              id="search-products"
              type="search"
              value={searchTerm}
              onChange={(event) => setQueryFilter("q", event.target.value)}
              placeholder="Search products"
              className="w-full rounded-full border border-border bg-white py-3 pl-11 pr-4 text-sm text-cacao focus:outline-none focus:border-rose-gold shadow-sm"
            />
          </label>
          
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className="lg:hidden rounded-full border border-border bg-white text-cacao font-semibold text-xs py-3 px-5 flex items-center gap-2 hover:bg-ivory transition-colors shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {((searchTerm ? 1 : 0) + (selectedCategory ? 1 : 0) + (selectedIntention ? 1 : 0) + (maxPrice < 2500 ? 1 : 0) > 0) && (
              <span className="w-2 h-2 rounded-full bg-rose-gold" />
            )}
          </button>

          {/* Item Count (Desktop) */}
          <span className="text-xs font-semibold text-cacao/50 hidden lg:block uppercase tracking-wider">
            Showing {processedProducts.length} premium ritual items
          </span>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 ml-auto">
            <ArrowUpDown className="w-4 h-4 text-cacao/45" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-border/80 rounded-full px-4 py-2.5 text-xs font-semibold text-cacao focus:outline-none focus:border-rose-gold shadow-sm cursor-pointer"
            >
              <option value="featured">Featured Options</option>
              <option value="rating">Best Selling</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">New Moon Drops</option>
            </select>
          </div>

        </div>

        {/* Main Grid Layout */}
        <div className="grid lg:grid-cols-4 gap-10">
          
          {/* Left Column: Filter Sidebar (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-1">
            <FilterSidebar
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              selectedIntention={selectedIntention}
              onSelectIntention={(value) => setQueryFilter("intention", value)}
              maxPrice={maxPrice}
              onChangeMaxPrice={setMaxPrice}
              onClearFilters={clearFilters}
            />
          </div>

          {/* Right Column: Product Grid */}
          <div className="lg:col-span-3">
            {processedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {processedProducts.map((prod) => (
                  <ProductCard key={prod.id} product={prod} />
                ))}
              </div>
            ) : (
              <div className="rounded-[2.5rem] border border-dashed border-border p-16 text-center bg-white/30 backdrop-blur">
                <div className="w-12 h-12 rounded-full bg-ivory flex items-center justify-center text-rose-gold mx-auto mb-4 border border-border/50">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-cacao mb-2">No Aligned Products</h3>
                <p className="text-sm text-cacao/60 max-w-xs mx-auto mb-6">
                  No ritual products matched your selected combo filters. Try resetting to see the full collection.
                </p>
                <button
                  onClick={clearFilters}
                  className="rounded-full bg-cacao text-ivory px-6 py-3 text-xs font-semibold hover:bg-clay transition shadow-sm"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile Filters Drawer Overlay */}
      <AnimatePresence>
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="absolute inset-0 bg-cacao"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-ivory shadow-2xl p-6 overflow-y-auto flex flex-col gap-6"
            >
              <div className="flex items-center justify-between border-b border-border/60 pb-4">
                <span className="font-heading text-2xl font-bold text-cacao">Filter Options</span>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 rounded-full hover:bg-white text-cacao"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Sidebar filter options */}
              <FilterSidebar
                selectedCategory={selectedCategory}
                onSelectCategory={(val: string) => {
                  setSelectedCategory(val);
                  setShowMobileFilters(false);
                }}
                selectedIntention={selectedIntention}
                onSelectIntention={(val: string) => {
                  setQueryFilter("intention", val);
                  setShowMobileFilters(false);
                }}
                maxPrice={maxPrice}
                onChangeMaxPrice={setMaxPrice}
                onClearFilters={() => {
                  clearFilters();
                  setShowMobileFilters(false);
                }}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};
