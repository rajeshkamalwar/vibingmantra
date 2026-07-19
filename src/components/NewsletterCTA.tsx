import React, { useState } from "react";
import { Sparkles, Moon, Star } from "lucide-react";
import { motion } from "framer-motion";
import { buildMailto } from "../lib/storefront";

export const NewsletterCTA: React.FC = () => {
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
    <section className="relative py-28 px-6 bg-gradient-to-br from-lotus/20 via-moon/40 to-sage/20 overflow-hidden flex items-center justify-center">
      
      {/* Decorative stars and moons floating */}
      <div className="absolute top-12 left-10 opacity-20 hidden sm:block animate-[bounce_4s_infinite_ease-in-out]">
        <Moon className="w-8 h-8 text-rose-gold fill-rose-gold/10" />
      </div>
      <div className="absolute bottom-12 right-12 opacity-20 hidden sm:block animate-[bounce_5s_infinite_ease-in-out_1s]">
        <Star className="w-6 h-6 text-marigold fill-marigold/10" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-5xl rounded-[3rem] bg-white/70 backdrop-blur-xl border border-white shadow-[0_30px_90px_rgba(90,60,40,0.12)] p-10 md:p-16 text-center overflow-hidden"
      >
        {/* Subtle interior border detail */}
        <div className="absolute inset-4 border border-rose-gold/10 rounded-[2.2rem] pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center gap-4 max-w-2xl mx-auto">
          
          <div className="p-3 bg-white border border-border rounded-full flex items-center justify-center text-rose-gold shadow-sm animate-pulse">
            <Sparkles className="w-5 h-5" />
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl text-cacao leading-tight tracking-tight mt-2">
            Receive rituals, offers, and moon-inspired drops.
          </h2>

          <p className="font-body text-base text-cacao/70 leading-relaxed mb-6">
            Join the Vibing Mantra circle for self-care journaling notes, seasonal new product launches, and exclusive early access to ritual kits.
          </p>

          <form onSubmit={handleSubmit} className="w-full flex flex-col sm:flex-row items-center gap-3">
            <input
              type="email"
              required
              placeholder="Enter your sacred email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full bg-white border border-border px-6 py-4 text-sm text-cacao focus:outline-none focus:border-rose-gold focus:ring-1 focus:ring-rose-gold shadow-inner"
            />
            <button
              type="submit"
              className="w-full sm:w-auto shrink-0 rounded-full bg-cacao text-ivory px-8 py-4 font-semibold hover:bg-clay hover:scale-105 active:scale-95 transition-all duration-300 shadow-md text-sm whitespace-nowrap"
            >
              Request Updates
            </button>
          </form>

          <span className="text-[10px] text-cacao/40 uppercase tracking-widest font-semibold mt-4">
            Your email app will open so you can send the request yourself.
          </span>

        </div>

      </motion.div>
    </section>
  );
};
