import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Send } from "lucide-react";
import logo from "../assets/logo.png";
import { buildMailto } from "../lib/storefront";


export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      window.location.href = buildMailto(
        "care@vibingmantra.com",
        "Newsletter subscription request",
        `Please add ${email.trim()} to the Vibing Mantra newsletter.`
      );
    }
  };

  return (
    <footer className="bg-cacao text-ivory py-20 px-6 border-t border-border/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center group">
            <img
              src={logo}
              alt="Vibing Mantra Logo"
              className="h-12 w-auto object-contain invert brightness-200 mix-blend-screen transition-all duration-300 group-hover:scale-105"
            />
          </Link>
          <p className="font-heading text-lg italic text-sand/80 max-w-xs mt-2">
            “Rituals for a luminous life.”
          </p>
          <p className="text-xs text-sand/60 leading-relaxed mt-2 max-w-xs">
            Sacred wellness essentials and premium intentional decor designed to bring balance, beauty, and energy alignment into modern homes.
          </p>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="font-heading text-lg font-semibold tracking-wider text-sand mb-6">
            Shop Collections
          </h4>
          <ul className="flex flex-col gap-3 text-sm text-sand/70">
            <li>
              <Link to="/category/candles" className="hover:text-rose-gold transition-colors">
                Luxury Candles
              </Link>
            </li>
            <li>
              <Link to="/category/bath-rituals" className="hover:text-rose-gold transition-colors">
                Ritual Bath Salts
              </Link>
            </li>
            <li>
              <Link to="/category/aura-kits" className="hover:text-rose-gold transition-colors">
                Aura Mist & Kits
              </Link>
            </li>
            <li>
              <Link to="/category/vastu-decor" className="hover:text-rose-gold transition-colors">
                Vastu Home Decor
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-rose-gold transition-colors">
                Gift Boxes & Sets
              </Link>
            </li>
          </ul>
        </div>

        {/* Rituals Links */}
        <div>
          <h4 className="font-heading text-lg font-semibold tracking-wider text-sand mb-6">
            Ritual Intentions
          </h4>
          <ul className="flex flex-col gap-3 text-sm text-sand/70">
            <li>
              <Link to="/shop?intention=Calm" className="hover:text-rose-gold transition-colors">
                Calm & Peace
              </Link>
            </li>
            <li>
              <Link to="/shop?intention=Love" className="hover:text-rose-gold transition-colors">
                Self-Love & Compassion
              </Link>
            </li>
            <li>
              <Link to="/shop?intention=Protection" className="hover:text-rose-gold transition-colors">
                Energy Protection
              </Link>
            </li>
            <li>
              <Link to="/shop?intention=Abundance" className="hover:text-rose-gold transition-colors">
                Abundance & Manifestation
              </Link>
            </li>
            <li>
              <Link to="/shop?intention=Focus" className="hover:text-rose-gold transition-colors">
                Focus & Intention
              </Link>
            </li>
            <li>
              <Link to="/shop?intention=Sleep" className="hover:text-rose-gold transition-colors">
                Restorative Sleep
              </Link>
            </li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-heading text-lg font-semibold tracking-wider text-sand mb-6">
            Vibing Mantra
          </h4>
          <ul className="flex flex-col gap-3 text-sm text-sand/70">
            <li>
              <Link to="/about" className="hover:text-rose-gold transition-colors">
                Our Story & Philosophy
              </Link>
            </li>
            <li>
              <Link to="/ritual-guide" className="hover:text-rose-gold transition-colors">
                Ritual Guides & Journal
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-rose-gold transition-colors">
                Bulk & Corporate Gifting
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-rose-gold transition-colors">
                Contact & Collaborations
              </Link>
            </li>
            <li>
              <Link to="/policies" className="hover:text-rose-gold transition-colors">
                Shipping & Returns Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="flex flex-col gap-4">
          <h4 className="font-heading text-lg font-semibold tracking-wider text-sand mb-2">
            Stay Connected
          </h4>
          <p className="text-xs text-sand/70 leading-relaxed mb-2">
            Receive self-care notes, lunar cycles updates, new product launches, and exclusive ritual invitation offers.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-2">
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-full bg-white/5 border border-white/20 text-white placeholder-sand/50 px-5 py-3 pr-12 text-sm focus:outline-none focus:border-rose-gold transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 w-10 bg-rose-gold text-white rounded-full flex items-center justify-center hover:bg-white hover:text-cacao hover:scale-105 transition-all duration-300 shadow-sm"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-sand/50">Opens an email draft for you to review and send.</p>
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-border/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-sand/50">
        <div>
          <p>© 2026 Vibing Mantra. All rights reserved. Handcrafted with soul and ritual intent in India.</p>
        </div>
        
        {/* Policy Links */}
        <div className="flex items-center gap-6">
          <Link to="/policies" className="hover:text-rose-gold transition-colors">Privacy</Link>
          <Link to="/policies" className="hover:text-rose-gold transition-colors">Terms</Link>
          <Link to="/policies" className="hover:text-rose-gold transition-colors">Shipping & Returns</Link>
        </div>
      </div>
    </footer>
  );
};
