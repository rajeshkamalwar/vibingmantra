import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Trash2 } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { products } from "../data/products";
import { parseStoredWishlist, readStorage, toggleWishlist, writeStorage } from "../lib/storefront";

export const Wishlist: React.FC = () => {
  const [savedIds, setSavedIds] = useState(() =>
    parseStoredWishlist(readStorage(localStorage, "vibing_mantra_wishlist"))
  );
  const savedProducts = products.filter((product) => savedIds.includes(product.id));

  const removeProduct = (productId: string) => {
    const next = toggleWishlist(savedIds, productId);
    writeStorage(localStorage, "vibing_mantra_wishlist", JSON.stringify(next));
    setSavedIds(next);
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="font-heading text-4xl sm:text-5xl text-cacao font-medium mb-10">Saved products</h1>
        {savedProducts.length === 0 ? (
          <div className="max-w-md mx-auto py-20 text-center flex flex-col items-center gap-5">
            <Heart className="w-10 h-10 text-rose-gold" />
            <h2 className="font-heading text-3xl text-cacao">Nothing saved yet</h2>
            <p className="text-sm text-cacao/60">Use the heart button on a product to keep it here on this device.</p>
            <Link to="/shop" className="rounded-full bg-cacao text-ivory px-8 py-4 font-semibold">Browse products</Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {savedProducts.map((product) => (
              <article key={product.id} className="rounded-[2rem] overflow-hidden border border-border/50 bg-white shadow-sm">
                <Link to={`/product/${product.slug}`}>
                  <div className="aspect-[4/3] bg-ivory">
                    <ImageWithFallback src={product.images[0]} alt={product.name} category={product.category} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] uppercase tracking-widest text-cacao/45">{product.category}</span>
                    <h2 className="font-heading text-2xl text-cacao mt-1">{product.name}</h2>
                    <p className="font-bold text-cacao mt-2">₹{product.price}</p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => removeProduct(product.id)}
                  className="mx-6 mb-6 flex items-center gap-2 text-xs font-bold text-clay hover:text-cacao"
                >
                  <Trash2 className="w-4 h-4" /> Remove from saved products
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
};
