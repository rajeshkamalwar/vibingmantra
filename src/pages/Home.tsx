import React from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { articles } from "../data/articles";
import { PageTransition } from "../components/PageTransition";
import { ProductCard } from "../components/ProductCard";
import { NewsletterCTA } from "../components/NewsletterCTA";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { Sparkles, ArrowRight, Star, Flame, Droplets, Moon } from "lucide-react";
import { motion } from "framer-motion";

// Cinematic Framer Motion Animation Settings
const transitionConfig = { duration: 0.85, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };

const fadeUp = {
  hidden: { opacity: 0, y: 36, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: transitionConfig }
};

const softReveal = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: transitionConfig }
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

export const Home: React.FC = () => {
  // Best Sellers (first 4 items in product list)
  const bestSellers = products.slice(0, 4);

  // Intention cards metadata
  const intentions = [
    {
      title: "Calm Evenings",
      description: "Quiet your thoughts and welcome a night of restorative sleep.",
      products: "candles, bath salts",
      colorMood: "from-lavender/35 to-moon",
      image: "/images/vibing-mantra/collections/candles.jpg",
      slug: "candles",
      intentTag: "Calm"
    },
    {
      title: "Aura Cleansing",
      description: "Clarify, reset, and shield the ambient energy of your body.",
      products: "aura kits, incense, crystals",
      colorMood: "from-sage/35 to-blush",
      image: "/images/vibing-mantra/collections/aura-kits.jpg",
      slug: "aura-kits",
      intentTag: "Cleansing"
    },
    {
      title: "Abundance & Focus",
      description: "Invite continuous growth, clarity, and auspicious flow.",
      products: "candles, intention kits",
      colorMood: "from-marigold-soft/30 to-rose-gold/30",
      image: "/images/vibing-mantra/collections/candles.jpg",
      slug: "candles",
      intentTag: "Abundance"
    },
    {
      title: "Home Harmony",
      description: "Cleanse spatial blockages and organize nooks with vastu geometry.",
      products: "vastu decor",
      colorMood: "from-sand to-ivory",
      image: "/images/vibing-mantra/collections/vastu-decor.jpg",
      slug: "vastu-decor",
      intentTag: "Protection"
    }
  ];

  return (
    <PageTransition>
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-cacao text-ivory border-b border-border/10">
        <img
          src="/images/vibing-mantra/hero-main.png"
          alt="Vibing Mantra ritual boutique"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cacao/65 via-cacao/20 to-cacao/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-cacao/65 via-transparent to-cacao/20" />

        <div className="relative z-10 w-full px-6 pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl flex flex-col items-start text-left gap-6"
            >
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur border border-white/25 px-4 py-2 text-[10px] uppercase font-bold tracking-widest shadow-sm text-ivory"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-rose-gold animate-ping" />
                NEW MOON RITUAL COLLECTION
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-heading text-5xl sm:text-6xl lg:text-[5.5rem] leading-[0.9] text-ivory font-medium max-w-2xl"
              >
                Rituals for a luminous life.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="font-body text-base sm:text-lg text-ivory/85 max-w-xl leading-relaxed"
              >
                Candles, bath salts, aura kits, and vastu-inspired decor crafted for softer spaces, calmer evenings, and intentional living.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
              >
                <Link
                  to="/shop"
                  className="text-center rounded-full bg-ivory text-cacao px-8 py-4.5 font-semibold text-sm hover:bg-sand hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_16px_40px_rgba(20,14,10,0.22)] btn-shine-sweep"
                >
                  Shop Rituals
                </Link>
                <a
                  href="#intentions"
                  className="text-center rounded-full bg-white/10 border border-white/35 text-ivory px-8 py-4.5 font-semibold text-sm hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm backdrop-blur"
                >
                  Find Your Intention
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Story Intro / Brand Philosophy Section (NEW) */}
      <section className="bg-ivory py-28 px-6 text-center border-b border-border/10">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-8">
          
          <motion.span
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="text-[11px] uppercase font-bold tracking-widest text-rose-gold block"
          >
            THE VIBING MANTRA WAY
          </motion.span>
          
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="font-heading text-4xl sm:text-5xl lg:text-[4.5rem] tracking-[-0.03em] leading-tight text-cacao font-medium max-w-4xl"
          >
            Small rituals can change the energy of an entire day.
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="font-body text-base md:text-lg text-cacao/70 leading-relaxed max-w-3xl"
          >
            Vibing Mantra was created for people who want their spaces, routines, and inner world to feel softer, clearer, and more intentional. Every candle, bath blend, aura kit, and decor piece is designed to become part of a beautiful daily ritual.
          </motion.p>

          {/* Philosophy Cards Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-10"
          >
            {/* Card 1: Cleanse */}
            <motion.div
              variants={softReveal}
              className="group bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-white p-8 flex flex-col items-center text-center gap-4 transition-all duration-500 hover:-translate-y-2 shadow-[0_12px_30px_rgba(70,45,30,0.02)] hover:shadow-[0_24px_50px_rgba(200,160,150,0.15)]"
            >
              <div className="w-14 h-14 rounded-full bg-lavender flex items-center justify-center text-cacao/75 shadow-inner">
                <Droplets className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-cacao">1. Cleanse</h3>
              <p className="font-body text-xs text-cacao/65 leading-relaxed">
                Begin by releasing the heavy, stagnant energy of the busy day behind you.
              </p>
            </motion.div>

            {/* Card 2: Align */}
            <motion.div
              variants={softReveal}
              className="group bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-white p-8 flex flex-col items-center text-center gap-4 transition-all duration-500 hover:-translate-y-2 shadow-[0_12px_30px_rgba(70,45,30,0.02)] hover:shadow-[0_24px_50px_rgba(200,160,150,0.15)]"
            >
              <div className="w-14 h-14 rounded-full bg-blush flex items-center justify-center text-cacao/75 shadow-inner">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-cacao">2. Align</h3>
              <p className="font-body text-xs text-cacao/65 leading-relaxed">
                Choose objects and daily practices that match your deliberate focus.
              </p>
            </motion.div>

            {/* Card 3: Glow */}
            <motion.div
              variants={softReveal}
              className="group bg-white/70 backdrop-blur-xl rounded-[2.5rem] border border-white p-8 flex flex-col items-center text-center gap-4 transition-all duration-500 hover:-translate-y-2 shadow-[0_12px_30px_rgba(70,45,30,0.02)] hover:shadow-[0_24px_50px_rgba(200,160,150,0.15)]"
            >
              <div className="w-14 h-14 rounded-full bg-marigold-soft flex items-center justify-center text-cacao/75 shadow-inner">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-cacao">3. Glow</h3>
              <p className="font-body text-xs text-cacao/65 leading-relaxed">
                Let your home nooks and aura energy feel lighter, warmer, and more alive.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* 3. Shop by Intention Section */}
      <section id="intentions" className="py-28 bg-ivory text-center px-6 border-b border-border/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="max-w-2xl mx-auto text-center mb-16 flex flex-col gap-3">
            <span className="text-[11px] uppercase font-bold tracking-widest text-rose-gold block mb-1">
              Curated Intentions
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium tracking-[-0.035em]">
              Begin with what your energy is asking for.
            </h2>
            <p className="font-body text-base text-cacao/65 max-w-lg mx-auto mt-2 leading-relaxed">
              Whether you need calm, clarity, protection, love, or a more balanced home, there is a ritual waiting for you.
            </p>
          </div>

          {/* Intention Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {intentions.map((intent) => (
              <motion.div
                key={intent.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-[2.5rem] h-[440px] bg-white border border-border/50 shadow-[0_15px_40px_rgba(70,45,30,0.03)] hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(70,45,30,0.08)] transition-all duration-500 flex flex-col justify-between"
              >
                
                {/* Visual Top Area */}
                <Link to={`/category/${intent.slug}`} className="absolute inset-0 z-0">
                  <ImageWithFallback
                    src={intent.image}
                    alt={intent.title}
                    category={intent.slug}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-1000 ease-out"
                  />
                  {/* Backdrop Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cacao/95 via-cacao/40 to-transparent z-10 opacity-75 group-hover:opacity-85 transition-opacity duration-300" />
                </Link>

                {/* Content Box */}
                <div className="relative z-20 mt-auto p-8 text-left text-white flex flex-col gap-2">
                  <span className="font-body text-[9px] uppercase tracking-widest text-rose-gold/90 font-bold block mb-1">
                    {intent.products}
                  </span>
                  <h3 className="font-heading text-3xl font-medium leading-none text-ivory">
                    {intent.title}
                  </h3>
                  <p className="font-body text-xs text-sand/80 mt-1.5 leading-relaxed">
                    {intent.description}
                  </p>
                  <Link
                    to={`/shop?intention=${intent.intentTag}`}
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-rose-gold group/link mt-3 self-start hover:text-white transition-colors"
                  >
                    Explore Ritual
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Ritual Journey Section (NEW) */}
      <section className="bg-cacao text-ivory py-32 px-6 rounded-t-[3.5rem] relative overflow-hidden border-b border-white/5">
        
        {/* Soft background glow circles */}
        <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] rounded-full bg-rose-gold/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] rounded-full bg-marigold-soft/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          
          <div className="max-w-2xl mx-auto flex flex-col gap-3 mb-20">
            <span className="text-[11px] uppercase font-bold tracking-widest text-rose-gold">
              SACRED TRANSITIONS
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white font-medium tracking-tight">
              A ritual is not a product. It is a pause.
            </h2>
            <p className="font-body text-base text-sand/70 max-w-lg mx-auto mt-2 leading-relaxed">
              Light the candle. Pour the bath. Set the intention. Let the room soften around you.
            </p>
          </div>

          {/* Steps Grid with growing connector line */}
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* The Horizontal Line (Desktop only) */}
            <div className="absolute top-[40px] left-[12.5%] right-[12.5%] h-0.5 bg-rose-gold/15 z-0 hidden md:block" />

            {/* Step 1: Light */}
            <div className="flex flex-col items-center relative z-10 gap-4 group">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-marigold-soft group-hover:scale-105 transition-transform duration-300">
                <Flame className="w-5 h-5 fill-marigold-soft/20 animate-pulse" />
              </div>
              <h3 className="font-heading text-2xl font-bold mt-2">1. Light</h3>
              <p className="font-body text-xs text-sand/70 leading-relaxed max-w-[200px]">
                Begin with flame, fragrance, and a slow mindful breath.
              </p>
            </div>

            {/* Step 2: Cleanse */}
            <div className="flex flex-col items-center relative z-10 gap-4 group">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-blush group-hover:scale-105 transition-transform duration-300">
                <Droplets className="w-5 h-5 fill-blush/20" />
              </div>
              <h3 className="font-heading text-2xl font-bold mt-2">2. Cleanse</h3>
              <p className="font-body text-xs text-sand/70 leading-relaxed max-w-[200px]">
                Use bath salts, smoke, or chimes to release the heavy day.
              </p>
            </div>

            {/* Step 3: Intend */}
            <div className="flex flex-col items-center relative z-10 gap-4 group">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-rose-gold group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-2xl font-bold mt-2">3. Intend</h3>
              <p className="font-body text-xs text-sand/70 leading-relaxed max-w-[200px]">
                Choose a mantra, crystal, or potion mist that holds your focus.
              </p>
            </div>

            {/* Step 4: Place */}
            <div className="flex flex-col items-center relative z-10 gap-4 group">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-lavender group-hover:scale-105 transition-transform duration-300">
                <Moon className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-2xl font-bold mt-2">4. Place</h3>
              <p className="font-body text-xs text-sand/70 leading-relaxed max-w-[200px]">
                Bring geometric balance to your room with vastu decor.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Best Sellers Section Refined */}
      <section className="py-28 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div className="text-left flex flex-col gap-3">
              <span className="text-[11px] uppercase font-bold tracking-widest text-rose-gold block mb-1">
                COMMUNITY FAVORITES
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium tracking-tight">
                Rituals our community keeps coming back to.
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-cacao hover:text-rose-gold transition-colors duration-200"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid of Best Sellers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {bestSellers.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>

        </div>
      </section>

      {/* 6. Refined Aura Kit Section */}
      <section className="py-28 bg-ivory px-6 border-t border-b border-border/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
                    {/* Left Column: Premium Aura Illustration */}
          <div className="lg:col-span-6 relative aspect-square rounded-[3rem] overflow-hidden border border-white shadow-sm group">
            <ImageWithFallback
              src="/images/vibing-mantra/lifestyle/aura-kit.jpg"
              alt="Signature Aura Kit"
              category="Aura Kits"
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
            />
            {/* Overlay details */}
            <div className="absolute inset-0 bg-gradient-to-t from-cacao/30 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-5 border border-dashed border-white/20 rounded-[2.5rem] pointer-events-none" />
            
            <div className="absolute bottom-6 left-6 right-6 text-center">
              <p className="text-[10px] text-cacao/80 font-bold bg-white/95 rounded-full py-2 px-4 backdrop-blur inline-block border border-white/60 shadow-sm">
                ✨ Wellness & Ambience Elixirs
              </p>
            </div>
          </div>


          {/* Right Column: Layered Content with 5 Staggered Rows */}
          <div className="lg:col-span-6 flex flex-col items-start text-left gap-6">
            <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
              Signature Aura Collection
            </span>
            
            <h2 className="font-heading text-4xl sm:text-5xl text-cacao font-medium leading-tight">
              Curated kits for the energy you want to return to.
            </h2>

            <p className="font-body text-base text-cacao/70 leading-relaxed">
              Each kit brings together candlelight, scent, crystals, incense, and intention cards so your ritual feels complete from the first moment.
            </p>

            {/* Feature Rows */}
            <div className="flex flex-col gap-4 w-full mt-2">
              <div className="flex items-center gap-4 border-b border-border/30 pb-3">
                <span className="text-xs font-bold text-rose-gold bg-rose-gold/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0">1</span>
                <div>
                  <h4 className="text-sm font-bold text-cacao">Intention card</h4>
                  <span className="text-[10px] text-cacao/50 font-semibold block">Custom penned guide card</span>
                </div>
              </div>
              <div className="flex items-center gap-4 border-b border-border/30 pb-3">
                <span className="text-xs font-bold text-rose-gold bg-rose-gold/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0">2</span>
                <div>
                  <h4 className="text-sm font-bold text-cacao">Aura potion bottle</h4>
                  <span className="text-[10px] text-cacao/50 font-semibold block">Organic sage aromatherapy mist</span>
                </div>
              </div>
              <div className="flex items-center gap-4 border-b border-border/30 pb-3">
                <span className="text-xs font-bold text-rose-gold bg-rose-gold/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0">3</span>
                <div>
                  <h4 className="text-sm font-bold text-cacao">Crystal pairing</h4>
                  <span className="text-[10px] text-cacao/50 font-semibold block">Charge-infused amethyst shards</span>
                </div>
              </div>
              <div className="flex items-center gap-4 border-b border-border/30 pb-3">
                <span className="text-xs font-bold text-rose-gold bg-rose-gold/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0">4</span>
                <div>
                  <h4 className="text-sm font-bold text-cacao">Incense ritual</h4>
                  <span className="text-[10px] text-cacao/50 font-semibold block">Hand-rolled slow-burning sandalwood</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-rose-gold bg-rose-gold/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0">5</span>
                <div>
                  <h4 className="text-sm font-bold text-cacao">Guided steps</h4>
                  <span className="text-[10px] text-cacao/50 font-semibold block">Detailed morning and evening routines</span>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-cacao/45 italic leading-relaxed border-t border-border/20 pt-4 w-full">
              Created for ambience, mindfulness, and self-care rituals. Not a medical product.
            </div>

            <Link
              to="/category/aura-kits"
              className="rounded-full bg-cacao text-ivory px-8 py-3.5 font-semibold hover:bg-clay hover:scale-105 active:scale-95 transition-all duration-300 shadow-md text-sm mt-2"
            >
              Explore Aura Kits
            </Link>
          </div>

        </div>
      </section>

      {/* 7. Refined Vastu Decor Section */}
      <section className="py-28 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="max-w-2xl mx-auto text-center mb-16 flex flex-col gap-3">
            <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
              Interior Styling
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium tracking-[-0.03em]">
              Objects that make a room feel lighter.
            </h2>
            <p className="font-body text-base text-cacao/65 max-w-lg mx-auto mt-2 leading-relaxed">
              Subtle vastu-inspired pieces for entryways, meditation corners, work desks, and quiet rooms — designed to bring beauty and intention into the spaces you use every day.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
                        {/* Left: Lifestyle layout graphic splits */}
            <div className="lg:col-span-5 relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-border/40 shadow-sm group">
              <ImageWithFallback
                src="/images/vibing-mantra/lifestyle/vastu-home.jpg"
                alt="Vastu Spatial Balance"
                category="Vastu Decor"
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
              />
              {/* Overlay details */}
              <div className="absolute inset-0 bg-gradient-to-t from-cacao/30 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-4 border border-white/20 rounded-[2.6rem] pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 text-center">
                <p className="text-[10px] text-cacao/80 font-bold bg-white/95 rounded-full py-2 px-4 backdrop-blur inline-block border border-white/60 shadow-sm">
                  ✨ Vastu Harmonious Spatial Balance
                </p>
              </div>
            </div>


            {/* Right: Decor Intention Cards */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              <div className="grid sm:grid-cols-2 gap-5 text-left">
                
                <div className="rounded-[1.75rem] bg-ivory border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-rose-gold/15 flex items-center justify-center text-rose-gold font-bold mb-4 shadow-inner">
                    1
                  </div>
                  <h4 className="font-heading text-lg font-bold text-cacao mb-2">Entryway Warmth</h4>
                  <p className="text-xs text-cacao/70 leading-relaxed font-body">
                    Elegant gemstone peacock statues and laughing Buddha showpieces at the entrance attract joy, wealth, and positive energies.
                  </p>
                </div>

                <div className="rounded-[1.75rem] bg-ivory border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-marigold-soft/15 flex items-center justify-center text-marigold-soft font-bold mb-4 shadow-inner">
                    2
                  </div>
                  <h4 className="font-heading text-lg font-bold text-cacao mb-2">Meditation Corners</h4>
                  <p className="text-xs text-cacao/70 leading-relaxed font-body">
                    Vastu chakra health and prosperity plates invite beautiful positive energy and aesthetic harmony to quiet corners.
                  </p>
                </div>

                <div className="rounded-[1.75rem] bg-ivory border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-sage/20 flex items-center justify-center text-sage font-bold mb-4 shadow-inner">
                    3
                  </div>
                  <h4 className="font-heading text-lg font-bold text-cacao mb-2">Desk Clarity</h4>
                  <p className="text-xs text-cacao/70 leading-relaxed font-body">
                    Clear quartz blocks on active workspaces anchor ambient computer electrical energy.
                  </p>
                </div>

                <div className="rounded-[1.75rem] bg-ivory border border-border p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-lavender/30 flex items-center justify-center text-lavender font-bold mb-4 shadow-inner">
                    4
                  </div>
                  <h4 className="font-heading text-lg font-bold text-cacao mb-2">Bedroom Calm</h4>
                  <p className="text-xs text-cacao/70 leading-relaxed font-body">
                    Quiet wood-wick soy blends support calm rest, clearing daytime nerve fatigue.
                  </p>
                </div>

              </div>

              <div className="self-start mt-4">
                <Link
                  to="/category/vastu-decor"
                  className="rounded-full bg-cacao text-ivory px-8 py-3.5 font-semibold hover:bg-clay hover:scale-105 active:scale-95 transition-all duration-300 text-sm shadow-md"
                >
                  Shop Vastu Styling
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 8. Refined Customer Stories Section */}
      <section className="py-28 bg-ivory px-6 border-b border-border/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="max-w-2xl mx-auto text-center mb-16 flex flex-col gap-3">
            <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
              TESTIMONIALS
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium">
              Stories from soulful homes.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Story 1 */}
            <div className="bg-white/75 backdrop-blur border border-white rounded-[2.25rem] p-8 shadow-[0_15px_30px_rgba(70,45,30,0.03)] text-left flex flex-col justify-between gap-6 hover:shadow-md transition-shadow duration-300 relative overflow-hidden">
              <div className="absolute top-6 right-8 text-rose-gold/20 font-logo text-7xl select-none leading-none">“</div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center text-marigold-soft">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-marigold-soft text-marigold-soft" />
                  ))}
                </div>
                <p className="font-heading text-xl italic text-cacao/95 leading-relaxed pr-6">
                  “The candle felt like a quiet evening in a jar. I now light it before journaling every night.”
                </p>
              </div>
              <div className="border-t border-border/40 pt-4 flex items-center justify-between text-xs text-cacao/65">
                <span className="font-bold">Meera S.</span>
                <span className="font-semibold text-cacao/45 uppercase tracking-wider">Mumbai</span>
              </div>
            </div>

            {/* Story 2 */}
            <div className="bg-white/75 backdrop-blur border border-white rounded-[2.25rem] p-8 shadow-[0_15px_30px_rgba(70,45,30,0.03)] text-left flex flex-col justify-between gap-6 hover:shadow-md transition-shadow duration-300 relative overflow-hidden">
              <div className="absolute top-6 right-8 text-rose-gold/20 font-logo text-7xl select-none leading-none">“</div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center text-marigold-soft">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-marigold-soft text-marigold-soft" />
                  ))}
                </div>
                <p className="font-heading text-xl italic text-cacao/95 leading-relaxed pr-6">
                  “The aura kit was beautifully packed and felt so thoughtful. It made a perfect gift.”
                </p>
              </div>
              <div className="border-t border-border/40 pt-4 flex items-center justify-between text-xs text-cacao/65">
                <span className="font-bold">Ananya R.</span>
                <span className="font-semibold text-cacao/45 uppercase tracking-wider">Delhi</span>
              </div>
            </div>

            {/* Story 3 */}
            <div className="bg-white/75 backdrop-blur border border-white rounded-[2.25rem] p-8 shadow-[0_15px_30px_rgba(70,45,30,0.03)] text-left flex flex-col justify-between gap-6 hover:shadow-md transition-shadow duration-300 relative overflow-hidden">
              <div className="absolute top-6 right-8 text-rose-gold/20 font-logo text-7xl select-none leading-none">“</div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center text-marigold-soft">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-marigold-soft text-marigold-soft" />
                  ))}
                </div>
                <p className="font-heading text-xl italic text-cacao/95 leading-relaxed pr-6">
                  “The vastu pieces are elegant enough for my modern home, but still carry a sense of meaning.”
                </p>
              </div>
              <div className="border-t border-border/40 pt-4 flex items-center justify-between text-xs text-cacao/65">
                <span className="font-bold">Kavya M.</span>
                <span className="font-semibold text-cacao/45 uppercase tracking-wider">Bengaluru</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 9. Ritual Journal Section Refined */}
      <section className="py-28 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div className="text-left flex flex-col gap-3">
              <span className="text-xs uppercase font-bold tracking-widest text-rose-gold">
                RITUAL JOURNAL
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-cacao font-medium">
                Notes for slower, softer living.
              </h2>
            </div>
            <Link
              to="/ritual-guide"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-cacao hover:text-rose-gold transition-colors duration-200"
            >
              Explore the Journal
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid of Articles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((art) => (
              <div
                key={art.id}
                className="group flex flex-col bg-ivory/50 rounded-[2.25rem] border border-border/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-moon via-sand to-blush/20 relative overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-cacao/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                  <ImageWithFallback
                    src={art.image}
                    alt={art.title}
                    category={art.category}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 z-20 rounded-full bg-white/90 backdrop-blur px-3.5 py-1.5 text-[9px] uppercase font-bold tracking-widest text-clay border border-border/40 shadow-sm">
                    {art.category}
                  </span>
                </div>

                <div className="p-6 text-left flex flex-col justify-between flex-grow gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] font-bold text-cacao/40 uppercase tracking-widest font-body">
                      {art.date} • {art.readTime}
                    </span>
                    <h3 className="font-heading text-2xl font-medium text-cacao group-hover:text-rose-gold transition-colors leading-tight line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-cacao/70 leading-relaxed font-body line-clamp-3">
                      {art.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/ritual-guide`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cacao hover:text-rose-gold transition-colors group/link mt-2 self-start"
                  >
                    Read More
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 10. Newsletter Refined */}
      <NewsletterCTA />

    </PageTransition>
  );
};
