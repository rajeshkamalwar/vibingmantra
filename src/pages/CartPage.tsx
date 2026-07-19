import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import { PageTransition } from "../components/PageTransition";
import { CartItem } from "../components/CartItem";
import { ShoppingBag, ArrowLeft, Gift, FileText, Check, ArrowRight, HelpCircle } from "lucide-react";

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    subtotal,
    total,
    shippingFee,
    isFreeShipping,
    amountNeededForFreeShipping,
    freeShippingThreshold,
    giftNote,
    setGiftNote,
    ritualWrapping,
    setRitualWrapping,
    addItem
  } = useCart();

  const [noteOpen, setNoteOpen] = useState(giftNote.length > 0);

  // Suggest upsells (products not currently in cart, max 2 items)
  const cartProductIds = cartItems.map((item) => item.product.id);
  const recommendedAddons = products
    .filter((p) => !cartProductIds.includes(p.id))
    .slice(0, 2);

  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-6 py-16 text-left">
        
        {/* Title */}
        <h1 className="font-heading text-4xl sm:text-5xl text-cacao font-medium mb-12">
          Your ritual cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-20 flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-ivory border border-border/60 text-rose-gold flex items-center justify-center shadow-inner">
              <ShoppingBag className="w-6 h-6" />
            </div>
            
            <h2 className="font-heading text-3xl font-semibold text-cacao">Your cart is empty</h2>
            
            <p className="font-body text-sm text-cacao/60 leading-relaxed">
              You haven't added any ritual candles, bath blends, or intention kits to your collection today.
            </p>

            <Link
              to="/shop"
              className="rounded-full bg-cacao text-ivory px-8 py-4 font-semibold hover:bg-clay transition shadow-md text-sm"
            >
              Discover the Boutique
            </Link>
          </div>
        ) : (
          
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Cart Items & Add-ons (8 Columns) */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Free Shipping Tracker Bar */}
              <div className="bg-ivory rounded-2xl border border-border/60 p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between text-xs font-semibold text-cacao">
                  <span>
                    {isFreeShipping
                      ? "✨ You qualify for Free automatic priority shipping!"
                      : `Add ₹${amountNeededForFreeShipping} more to qualify for Free Shipping.`}
                  </span>
                  <span className="text-cacao/50">Threshold: ₹{freeShippingThreshold}</span>
                </div>
                
                {/* Progress bar line */}
                <div className="w-full h-2.5 bg-border/40 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-rose-gold to-marigold rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
                  />
                </div>

                {!isFreeShipping && (
                  <Link
                    to="/shop"
                    className="text-[11px] font-bold text-clay hover:text-cacao flex items-center gap-1 self-start transition-colors"
                  >
                    Browse more products to hit threshold
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>

              {/* Items List */}
              <div className="bg-white rounded-[2.5rem] border border-border/60 p-6 md:p-8 shadow-sm">
                <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/40 block mb-2 border-b border-border/40 pb-2">
                  Review ritual items ({cartItems.length})
                </span>
                
                <div className="flex flex-col">
                  {cartItems.map((item) => (
                    <CartItem key={item.product.id} item={item} />
                  ))}
                </div>

                {/* Return Shopping */}
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cacao/50 hover:text-rose-gold transition-colors mt-6"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Continue Shopping
                </Link>
              </div>

              {/* Gifting Add-ons & Upsell Checklist */}
              <div className="bg-white rounded-[2.5rem] border border-border/60 p-6 md:p-8 shadow-sm text-left flex flex-col gap-6">
                <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/40 block border-b border-border/40 pb-2">
                  Ritual Gifting Options
                </span>

                {/* 1. Ritual Wrapping Toggle */}
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => setRitualWrapping(!ritualWrapping)}
                    role="checkbox"
                    aria-checked={ritualWrapping}
                    aria-label="Add ritual gift wrapping for ₹149"
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-1 transition-all ${
                      ritualWrapping
                        ? "bg-rose-gold border-rose-gold text-white"
                        : "border-border hover:border-sandalwood"
                    }`}
                  >
                    {ritualWrapping && <Check className="w-3.5 h-3.5" />}
                  </button>
                  
                  <div className="flex-grow">
                    <div className="flex justify-between items-center">
                      <span className="font-heading text-lg font-bold text-cacao flex items-center gap-2">
                        <Gift className="w-4 h-4 text-rose-gold" />
                        Add Ritual Gift Wrapping
                      </span>
                      <span className="text-sm font-bold text-cacao shrink-0 ml-4">
                        +₹149
                      </span>
                    </div>
                    <p className="text-xs text-cacao/65 leading-relaxed font-body mt-1">
                      Our signature premium gold-foiled drawer drawer, secured with organic jute strings and finished with a hot seal gold wax stamp. Elegant gift cards included.
                    </p>
                  </div>
                </div>

                {/* 2. Gift Note Area */}
                <div className="flex flex-col gap-3 mt-2 border-t border-border/30 pt-6">
                  <button
                    onClick={() => setNoteOpen(!noteOpen)}
                    aria-expanded={noteOpen}
                    className="font-heading text-lg font-bold text-cacao hover:text-rose-gold transition-colors flex items-center gap-2 text-left"
                  >
                    <FileText className="w-4 h-4 text-rose-gold" />
                    {noteOpen ? "Remove Customized Gift Note" : "Add a Personalized Gift Note"}
                  </button>
                  
                  {noteOpen && (
                    <div className="flex flex-col gap-2 animate-fadeIn">
                      <p className="text-xs text-cacao/60 font-body">
                        Type a message for your recipient — we will handwrite it elegantly in calligraphy on organic sandalwood paper.
                      </p>
                      <textarea
                        rows={3}
                        placeholder="Write your blessings / wishes here..."
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        className="w-full rounded-2xl bg-ivory border border-border px-4 py-3 text-xs focus:outline-none focus:border-rose-gold shadow-inner text-cacao"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Recommended Upsell Items */}
              {recommendedAddons.length > 0 && (
                <div className="bg-white rounded-[2.5rem] border border-border/60 p-6 md:p-8 shadow-sm">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/40 block mb-6 border-b border-border/40 pb-2">
                    Recommended additions to your ritual
                  </span>
                  
                  <div className="grid sm:grid-cols-2 gap-5">
                    {recommendedAddons.map((addon) => (
                      <div
                        key={addon.id}
                        className="flex items-center gap-4 bg-ivory/50 rounded-2xl border border-border/60 p-4"
                      >
                        <div className="w-14 aspect-[4/5] rounded-xl overflow-hidden shrink-0 border border-border/40 bg-sand/10">
                          <img
                            src={addon.images[0]}
                            alt={addon.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-left flex-grow">
                          <h4 className="font-heading text-base font-bold text-cacao line-clamp-1">
                            {addon.name}
                          </h4>
                          <span className="text-xs font-semibold text-cacao/50 block">
                            ₹{addon.price}
                          </span>
                          <button
                            onClick={() => addItem(addon, 1)}
                            className="text-[11px] font-bold text-clay hover:text-cacao transition-colors mt-1 uppercase tracking-wider block"
                          >
                            + One Click Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Order Summary (4 Columns) */}
            <div className="lg:col-span-4 sticky top-28 bg-white rounded-[2.5rem] border border-border/60 p-8 shadow-sm">
              <span className="text-[10px] uppercase font-bold tracking-widest text-cacao/40 block mb-6 border-b border-border/40 pb-2">
                Order Summary
              </span>
              
              <div className="flex flex-col gap-4 text-sm font-body border-b border-border/40 pb-6 mb-6">
                {/* Subtotal */}
                <div className="flex justify-between items-center text-cacao/80">
                  <span>Subtotal</span>
                  <span className="font-bold text-cacao">₹{subtotal}</span>
                </div>

                {/* Shipping */}
                <div className="flex justify-between items-center text-cacao/80">
                  <span>Shipping Fee</span>
                  <span className="font-bold text-cacao">
                    {shippingFee === 0 ? (
                      <span className="text-rose-gold uppercase tracking-wider font-semibold">Free</span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>

                {/* Wrapping */}
                {ritualWrapping && (
                  <div className="flex justify-between items-center text-cacao/80">
                    <span>Ritual Wax Gift Wrap</span>
                    <span className="font-bold text-cacao">₹149</span>
                  </div>
                )}
              </div>

              {/* Total Price */}
              <div className="flex justify-between items-center text-lg font-heading font-semibold text-cacao mb-8">
                <span>Total Amount</span>
                <span className="text-2xl font-bold">₹{total}</span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full rounded-full bg-cacao text-ivory py-4 font-semibold hover:bg-clay hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-md text-sm mb-6 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Continue to Checkout
              </button>

              {/* Checkout explanation */}
              <div className="flex flex-col gap-3 bg-ivory/60 border border-border/40 rounded-2xl p-4 text-[10px] text-cacao/60 leading-relaxed font-body">
                <div className="flex items-center gap-2 font-semibold text-cacao">
                  <ShoppingBag className="w-3.5 h-3.5 text-rose-gold" />
                  Secure cash-on-delivery checkout
                </div>
                <span>Your order is saved securely with server-verified pricing and inventory. Pay the delivery partner when your ritual order arrives.</span>
              </div>

              {/* Help */}
              <Link to="/contact" className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-cacao/40 uppercase tracking-widest mt-6 hover:text-rose-gold transition-colors">
                <HelpCircle className="w-3.5 h-3.5" />
                Need Gifting Assistance?
              </Link>

            </div>

          </div>

        )}

      </div>
    </PageTransition>
  );
};
