import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Menu, X, ShoppingBag, Search, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";


export const Navbar: React.FC = () => {
  const { totalQuantity } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [showHomeHeader, setShowHomeHeader] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      setShowHomeHeader(window.scrollY >= window.innerHeight - 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const links = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Candles", path: "/category/candles" },
    { name: "Bath Rituals", path: "/category/bath-rituals" },
    { name: "Aura Kits", path: "/category/aura-kits" },
    { name: "Vastu Decor", path: "/category/vastu-decor" },
    { name: "Ritual Guide", path: "/ritual-guide" },
    { name: "Tattoo Design", path: "/tattoo-design" }
  ];

  const activeLink = (path: string) => {
    return location.pathname === path
      ? "text-rose-gold border-b-2 border-rose-gold"
      : "text-cacao/80 hover:text-rose-gold transition-colors duration-200";
  };

  return (
    <nav
      className={`z-50 bg-ivory/80 backdrop-blur-xl border-b border-border/60 transition-all duration-300 ${
        isHome
          ? `fixed inset-x-0 top-0 ${showHomeHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`
          : "sticky top-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex items-center justify-between gap-6">
        
        {/* Left: Brand Logo */}
        <Link to="/" className="flex shrink-0 items-center group py-1">
          <img
            src={logo}
            alt="Vibing Mantra Logo"
            className="h-10 w-auto object-contain mix-blend-multiply transition-all duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Center Links (Desktop) */}
        <div className="hidden lg:flex items-center justify-center gap-5 xl:gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`whitespace-nowrap font-body text-sm font-medium tracking-wide py-1 ${activeLink(link.path)}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-3 xl:gap-4">
          <Link
            to="/shop#search-products"
            className="p-2 text-cacao hover:text-rose-gold transition-colors hidden md:block"
            title="Search Products"
            aria-label="Search products"
          >
            <Search className="w-5 h-5" />
          </Link>
          <Link
            to="/wishlist"
            className="p-2 text-cacao hover:text-rose-gold transition-colors hidden md:block"
            title="Saved products"
            aria-label="View saved products"
          >
            <Heart className="w-5 h-5" />
          </Link>
          <Link
            to="/cart"
            className="p-2 text-cacao hover:text-rose-gold transition-colors relative"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <AnimatePresence>
              {totalQuantity > 0 && (
                <motion.span
                  key={totalQuantity}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 12 }}
                  className="absolute -top-1.5 -right-1.5 bg-rose-gold text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm select-none"
                >
                  {totalQuantity}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Shop Rituals CTA */}
          <Link
            to="/shop"
            className="hidden sm:inline-block whitespace-nowrap rounded-full bg-cacao text-ivory px-6 py-2.5 text-sm font-semibold hover:bg-clay hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm"
          >
            Shop Rituals
          </Link>

          {/* Hamburger Menu (Mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-cacao hover:text-rose-gold transition-colors lg:hidden"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-x-0 top-[73px] bottom-0 z-40 bg-ivory flex flex-col justify-between px-6 py-12 border-t border-border/40 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6 text-center">
              {links.map((link, idx) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="font-heading text-3xl font-medium text-cacao hover:text-rose-gold block py-2 transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col gap-4 mt-12 items-center">
              <Link
                to="/wishlist"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 font-body font-semibold text-lg text-cacao"
              >
                <Heart className="w-5 h-5 text-rose-gold" />
                Saved Products
              </Link>
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 font-body font-semibold text-lg text-cacao"
              >
                <ShoppingBag className="w-5 h-5 text-rose-gold" />
                View Cart ({totalQuantity} items)
              </Link>
              <Link
                to="/shop"
                onClick={() => setIsOpen(false)}
                className="w-full max-w-xs text-center rounded-full bg-cacao text-ivory py-4 font-semibold hover:bg-clay transition"
              >
                Shop Rituals
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
