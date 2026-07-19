import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useCart } from "../context/CartContext";

export const AppLayout: React.FC = () => {
  const { pathname } = useLocation();
  const { toastMessage } = useCart();
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-ivory text-cacao antialiased selection:bg-rose-gold/20 selection:text-cacao">
      {/* Dynamic Floating Toast System */}
      {toastMessage && (
        <div className="fixed bottom-20 right-6 z-50 animate-bounce" role="status" aria-live="polite">
          <div className="rounded-full bg-cacao text-ivory px-6 py-3 shadow-[0_10px_30px_rgba(40,30,20,0.25)] border border-white/10 flex items-center gap-3 text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-rose-gold animate-ping" />
            {toastMessage}
          </div>
        </div>
      )}

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-cacao text-ivory shadow-[0_10px_30px_rgba(40,30,20,0.25)] transition hover:bg-clay hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold focus-visible:ring-offset-2"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}

      {/* Navbar */}
      <Navbar />

      {/* Main Content Area with Outlet */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};
