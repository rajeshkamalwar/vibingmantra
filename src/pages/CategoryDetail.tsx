import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { categories } from "../data/categories";
import { products } from "../data/products";
import { PageTransition } from "../components/PageTransition";
import { ProductCard } from "../components/ProductCard";
import { HelpCircle, ChevronDown, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export const CategoryDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Find correct category metadata
  const categoryMeta = categories.find((c) => c.slug === slug);

  // Filter products matching this category slug
  const matchingProducts = products.filter((p) => {
    if (!categoryMeta) return false;
    // Map category name to slug
    const normalizedCategory = p.category.toLowerCase().replace(/\s+/g, "-");
    const normalizedSlug = categoryMeta.slug.toLowerCase();
    return normalizedCategory === normalizedSlug;
  });

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  if (!categoryMeta) {
    return (
      <PageTransition>
        <div className="max-w-7xl mx-auto px-6 py-28 text-center">
          <h2 className="font-heading text-4xl font-bold text-cacao mb-4">Collection Not Found</h2>
          <p className="text-sm text-cacao/60 mb-8">
            The ritual collection you are looking for does not exist or has moved.
          </p>
          <Link
            to="/shop"
            className="rounded-full bg-cacao text-ivory px-6 py-3 font-semibold hover:bg-clay transition"
          >
            Back to Boutique Shop
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Category Hero Block */}
        <div className="rounded-[3rem] bg-gradient-to-br from-moon via-sand to-lotus/20 p-8 md:p-16 border border-white text-left mb-16 shadow-sm relative overflow-hidden">
          {/* Subtle line art circles in background */}
          <div className="absolute inset-0 z-0 opacity-10 pointer-events-none flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-2/3 h-2/3 stroke-cacao" strokeWidth="0.5" fill="none">
              <circle cx="50" cy="50" r="40" />
              <path d="M50 5 L50 95 M5 50 L95 50" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl flex flex-col gap-4">
            <span className="text-xs uppercase font-bold tracking-widest text-rose-gold block mb-1">
              Ritual Collection
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium leading-none">
              {categoryMeta.title}
            </h1>
            <p className="font-body text-base md:text-lg text-cacao/75 leading-relaxed mt-2">
              {categoryMeta.description}
            </p>
          </div>
        </div>

        {/* Product Grid Section */}
        <div className="mb-24">
          <div className="text-left mb-10 flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/40">
              Collection Catalogue
            </span>
            <h2 className="font-heading text-3xl font-semibold text-cacao">
              Intention-crafted items in {categoryMeta.name}
            </h2>
          </div>

          {matchingProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {matchingProducts.map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-cacao/50 italic py-8">
              No products found in this category right now. Check back shortly.
            </p>
          )}
        </div>

        {/* Split Layout: Tips & FAQ Accordion */}
        <div className="grid lg:grid-cols-12 gap-12 border-t border-border/60 pt-20 text-left">
          
          {/* Left Column: Ritual Tips Block */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-rose-gold/15 text-rose-gold rounded-full flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-cacao">
                How to incorporate these into rituals
              </h3>
            </div>
            
            <p className="text-sm text-cacao/70 leading-relaxed font-body mb-2">
              Every Vibing Mantra product is a physical anchor for your mindfulness practice. Follow these simple tips to build consistent wellness routines.
            </p>

            <div className="flex flex-col gap-4">
              {categoryMeta.tips.map((tip, idx) => (
                <div key={idx} className="flex gap-4 bg-white/40 p-5 rounded-2xl border border-border/40 shadow-sm">
                  <span className="font-heading text-3xl font-semibold text-rose-gold/50 leading-none select-none">
                    0{idx + 1}
                  </span>
                  <p className="text-xs text-cacao/80 leading-relaxed font-body mt-0.5">
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: FAQ Accordion */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-marigold/15 text-marigold rounded-full flex items-center justify-center">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-cacao">
                Frequently Asked Questions
              </h3>
            </div>

            <p className="text-sm text-cacao/70 leading-relaxed font-body mb-2">
              Answers to shipping, sourcing, ingredients, and usage details for this collection.
            </p>

            <div className="flex flex-col gap-3">
              {categoryMeta.faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-border/80 rounded-2xl bg-white overflow-hidden shadow-sm"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={activeFaq === idx}
                      className="w-full px-6 py-5 flex items-center justify-between text-left font-heading text-lg font-bold text-cacao hover:text-rose-gold transition-colors"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-cacao/50 transition-transform duration-300 shrink-0 ml-4 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: isOpen ? "auto" : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-xs text-cacao/70 leading-relaxed font-body border-t border-border/30">
                        {faq.answer}
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </PageTransition>
  );
};
