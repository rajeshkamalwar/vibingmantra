export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  stock?: number;
  rating: number;
  badge?: string;
  intention: string[];
  description: string;
  images: string[];
  includes: string[];
  howToUse: string[];
  ingredients?: string;
  careInstructions?: string;
  disclaimer?: string;
}

export const products: Product[] = [
  {
    id: "moonlit-sandalwood-candle",
    slug: "moonlit-sandalwood-candle",
    name: "Moonlit Sandalwood Candle",
    category: "Candles",
    price: 799,
    rating: 4.9,
    badge: "Best Seller",
    intention: ["Calm", "Sleep", "Focus"],
    description: "A warm sandalwood candle hand-poured with pure soy wax, crafted for peaceful evenings and slow sacred self-care rituals.",
    images: [
      "/images/vibing-mantra/products/moonlit-sandalwood-candle-1.jpg",
      "/images/vibing-mantra/products/moonlit-sandalwood-candle-2.jpg"
    ],
    includes: [
      "Hand-poured coconut soy candle (220g)",
      "Premium wooden wick that crackles softly",
      "Reusable luxury amber glass jar",
      "Sandalwood & vanilla essential oil blend"
    ],
    howToUse: [
      "Trim the wick to 1/4 inch before lighting each time.",
      "Burn for at least 2 hours on the first light to achieve a full melt pool.",
      "Never leave a burning candle unattended.",
      "Breathe deeply and repeat: 'I release what is heavy, I welcome what is light.'"
    ],
    ingredients: "100% natural soy wax, pure organic sandalwood extract, warm vanilla bean absolute, natural wooden wick.",
    careInstructions: "Store in a cool, dry place. Keep lid closed when not in use to preserve the precious essential oil aroma."
  },
  {
    id: "rose-quartz-bath-salt-jar",
    slug: "rose-quartz-bath-salt-jar",
    name: "Rose Quartz Bath Salt Jar",
    category: "Bath Rituals",
    price: 649,
    rating: 4.8,
    badge: "New Moon Drop",
    intention: ["Love", "Calm", "New Beginnings"],
    description: "Infuse your bath ritual with the vibrations of unconditional love. Mineral-rich salts blended with dried rose petals and heart-opening botanical extracts.",
    images: [
      "/images/vibing-mantra/products/rose-quartz-bath-salt-jar-1.jpg"
    ],
    includes: [
      "Apothecary glass jar of premium ritual salts (350g)",
      "Raw charge-infused Rose Quartz crystal",
      "Organic muslin ritual herbal tea bag",
      "Wooden measuring scoop"
    ],
    howToUse: [
      "Add 3-4 scoops of salts directly to warm bathwater or place them inside the muslin bag for a clean steep.",
      "Hold the raw Rose Quartz crystal in your hand and visualize deep, soothing self-love.",
      "Soak for 20 minutes, soaking in the mineral goodness.",
      "Repeat the mantra: 'I am worthy of soft, endless love.'"
    ],
    ingredients: "Fine Epsom salt, pure Dead Sea minerals, pink Himalayan salt, organic damask rose petals, rose geranium essential oil, jojoba nourishing base.",
    careInstructions: "Keep jar tightly sealed. Avoid letting water get inside the bottle to prevent clumping."
  },
  {
    id: "aura-glow-potion-kit",
    slug: "aura-glow-potion-kit",
    name: "Aura Glow Potion Kit",
    category: "Aura Kits",
    price: 1299,
    rating: 4.9,
    badge: "Most Gifted",
    intention: ["Cleansing", "Protection", "Abundance"],
    description: "An elegant intention kit combining cleansing potion mist, sacred Palo Santo, incense, and cards to clarify, raise, and protect your home and aura.",
    images: [
      "/images/vibing-mantra/products/aura-glow-potion-kit-1.jpg"
    ],
    includes: [
      "Aura Glow Essential Mist (50ml bottle)",
      "Responsibly sourced Palo Santo stick",
      "2 sticks of premium slow-burning sandalwood incense",
      "Small raw Amethyst cluster",
      "Gold-foiled Aura Ritual Guidance cards"
    ],
    howToUse: [
      "Gently mist the Aura Glow elixir around your body and crown chakra.",
      "Light the Palo Santo stick, let it burn for 30 seconds, then blow it out, using the gentle smoke to trace the outline of your space.",
      "Place the Amethyst crystal nearby to capture and filter ambient energy.",
      "Draw an Aura Guidance card to set your focal mantra for the day."
    ],
    ingredients: "Pure spring water base, witch hazel, organic white sage essential oil, sacred tulsi oil, colloidal silver stabilizers.",
    disclaimer: "This product supports ambience, mindfulness, and personal rituals. It is not intended to diagnose, treat, cure, or prevent any condition.",
    careInstructions: "Store out of direct sunlight. Shake well before spraying. Mist is for external atmospheric use only."
  },
  {
    id: "chakra-wall-decor",
    slug: "chakra-wall-decor",
    name: "7 Chakra Wall Decor",
    category: "Vastu Decor",
    price: 999,
    rating: 4.8,
    badge: "Room Vibe",
    intention: ["Energy", "Calm", "Aesthetic"],
    description: "This chakra wall decor completely changed my room vibe. Spiritual home decor idea for positive energy, meditation corners and bedrooms. It features seven wooden panels, each representing a primary chakra with its corresponding symbol, color, and spiritual significance.",
    images: [
      "/images/vibing-mantra/products/chakra-wall-decor-1.png"
    ],
    includes: [
      "7-Chakra Wooden Panel Wall Hanging",
      "Rustic hanging branch with organic jute rope",
      "Chakra alignment & placement guide card"
    ],
    howToUse: [
      "Hang in your bedroom, living room, or meditation space to invite positive energy flow.",
      "Use as a focal point during chakra meditation to align your physical and subtle energies.",
      "Place in the East or Northeast zone of your space to boost clarity and harmony.",
      "Dust gently with a dry microfiber cloth to keep it clean and vibrant."
    ],
    ingredients: "Seasoned natural pine wood panels, dyed natural hemp rope, protective matte finish.",
    careInstructions: "Keep away from high humidity, wet wiping, and fire."
  },
  {
    id: "golden-7-horses",
    slug: "golden-7-horses",
    name: "Golden 7 Running Horses Showpiece",
    category: "Vastu Decor",
    price: 1899,
    rating: 4.9,
    badge: "Royal Vibe",
    intention: ["Power", "Prosperity", "Focus"],
    description: "Apne home ya office space ko ek royal aur powerful vibe dein is stunning Golden 7 Running Horses showpiece ke saath. Feng Shui aur Vastu ke hisaab se 7 running horses success, growth aur unstoppable progress ka symbol maane jaate hain. Iska luxurious golden finish aur intricate detailing ise ek premium statement decor piece banata hai jo instantly attention grab karta hai.",
    images: [
      "/images/vibing-mantra/products/golden-7-horses-1.jpg"
    ],
    includes: [
      "Intricately detailed 7 Running Horses solid showpiece",
      "Luxurious golden electroplated finish stand",
      "Premium wooden display base",
      "Vastu direction placement guide booklet"
    ],
    howToUse: [
      "Place on a table or cabinet in the South direction of your living room or office cabin to attract success.",
      "Ensure the horses are facing inside the room, symbolizing energy and progress coming in.",
      "Do not place near the main entrance door or facing outside the house.",
      "Wipe with a clean, dry microfiber cloth to maintain the premium gold shine."
    ],
    ingredients: "High-quality resin core with thick premium gold electroplated brass finish.",
    careInstructions: "Do not clean with harsh chemical liquids, water, or acidic substances. Protect from scratches."
  },
  {
    id: "protection-energy-kit",
    slug: "protection-energy-kit",
    name: "Protection Energy Kit",
    category: "Aura Kits",
    price: 1499,
    rating: 4.9,
    badge: "Best Seller",
    intention: ["Protection", "Cleansing", "Calm"],
    description: "Reclaim your boundaries. An energy kit specifically designed to shield from ambient stress and cleanse spaces of stale vibrations.",
    images: [
      "/images/vibing-mantra/products/protection-energy-kit-1.jpg"
    ],
    includes: [
      "Black Tourmaline protection shield crystal",
      "Sacred Himalayan rock salt chunk",
      "Black Sage smudge bundle",
      "Volcanic charcoal incense cones (pack of 5)",
      "Laminated Protection Mantra ritual card"
    ],
    howToUse: [
      "Place the Black Tourmaline crystal near your front entrance or on your main desk.",
      "Light the Black Sage bundle, wave the fragrant smoke gently around the corners of your room.",
      "Sit in quiet contemplation for 5 minutes, inhaling the rich grounding charcoal scent.",
      "Repeat the mantra: 'My space is my temple. Only light and peace may reside within.'"
    ],
    ingredients: "Responsibly gathered black sage, premium grade rough black tourmaline, therapeutic botanical oils.",
    disclaimer: "This product supports ambience, mindfulness, and personal rituals. It is not intended to diagnose, treat, cure, or prevent any condition.",
    careInstructions: "Keep in dry, airy conditions. Ensure the smudge stick is fully extinguished after every single use."
  },
  {
    id: "abundance-candle-ritual-box",
    slug: "abundance-candle-ritual-box",
    name: "Abundance Candle Ritual Box",
    category: "Candles",
    price: 1799,
    rating: 5.0,
    badge: "Limited Edition",
    intention: ["Abundance", "New Beginnings", "Focus"],
    description: "A complete manifestation ritual inside a gold-foiled luxury box, featuring green aventurine, sacred spice oils, and beautiful intention cards.",
    images: [
      "/images/vibing-mantra/products/abundance-candle-ritual-box-1.jpg"
    ],
    includes: [
      "Manifestation soy candle with Green Aventurine chips (300g)",
      "Polished Green Aventurine manifest stone",
      "Gold ink copper gel pen & gold-trimmed manifestation paper",
      "Sandalwood and patchouli aura mist (10ml)"
    ],
    howToUse: [
      "Spray the sandalwood mist to clear the air, sitting comfortably with the manifestation card.",
      "Write your heart's vision in gold ink on the manifestation parchment.",
      "Place the green aventurine stone on top of the paper, and light the manifestation candle.",
      "Focus on the soft flame, letting the spiced cedarwood scent inspire focus and endless growth."
    ],
    ingredients: "Coconut soy wax, pure patchouli absolute, cedarwood oil, green aventurine crystals, copper foil highlights.",
    careInstructions: "Store in a cool, dark room. Trim wick before lighting to minimize smoke and maximize wax longevity."
  },
  {
    id: "himalayan-calm-bath-soak",
    slug: "himalayan-calm-bath-soak",
    name: "Himalayan Calm Bath Soak",
    category: "Bath Rituals",
    price: 699,
    rating: 4.8,
    badge: "Soft Calm",
    intention: ["Calm", "Sleep", "Cleansing"],
    description: "Steep yourself in absolute serenity. Formulated with coarse Himalayan salts and lavender oil to untangle nerve tension and support restorative rest.",
    images: [
      "/images/vibing-mantra/products/himalayan-calm-bath-soak-1.jpg"
    ],
    includes: [
      "Himalayan Pink Salt crystals soak blend (400g)",
      "Organic dried lavender sprigs and buds",
      "Natural bath tea filter pouch",
      "Soothing ritual instructions booklet"
    ],
    howToUse: [
      "Dissolve a generous cup of salts into a running hot bath.",
      "Allow 5 minutes for the bath tea blend to infuse thoroughly.",
      "Immerse yourself, keeping your focus on the peaceful, steady rhythm of your breathing.",
      "Soak before bed to cultivate a smooth, restorative night's rest."
    ],
    ingredients: "Authentic Himalayan pink salt crystals, French lavender flower buds, pure lavender organic essential oil, sweet almond oil extract.",
    careInstructions: "Keep out of humid spaces when not in use. Highly hygroscopic salts naturally absorb ambient water."
  },
  {
    id: "laughing-buddha-statue",
    slug: "laughing-buddha-statue",
    name: "Laughing Buddha Statue",
    category: "Vastu Decor",
    price: 799,
    rating: 4.8,
    badge: "Joy & Wealth",
    intention: ["Joy", "Abundance", "Calm"],
    description: "Laughing Buddha Statue – Symbol of Happiness, Wealth & Positive Energy. A joyful decor piece for living rooms, offices and gifting, known for good luck, abundance and peaceful vibes. Bring joy and prosperity into your home with this beautifully crafted Laughing Buddha statue.",
    images: [
      "/images/vibing-mantra/products/laughing-buddha-statue-1.png"
    ],
    includes: [
      "Handcrafted Laughing Buddha wealth statue",
      "Premium wooden display altar stand",
      "Set of 3 Chinese fortune coins with red thread",
      "Luxury velvet presentation gift box"
    ],
    howToUse: [
      "Place the Laughing Buddha facing the main door of your house to attract wealth and positive energy.",
      "Position at eye level or higher; never place it on the floor or in the bedroom/bathroom.",
      "Rub the Buddha's belly daily to invite happiness, luck, and prosperity into your life.",
      "Dust gently with a clean soft brush or dry cloth."
    ],
    ingredients: "Premium polished stone resin compound with natural gold style finish.",
    careInstructions: "Handle with care to avoid chipping. Keep away from direct heat and water splashes."
  },
  {
    id: "gemstone-brass-peacock",
    slug: "gemstone-brass-peacock",
    name: "Gemstone Brass Peacock Statue",
    category: "Vastu Decor",
    price: 2199,
    rating: 4.9,
    badge: "Artisanal Royal",
    intention: ["Prosperity", "Aesthetic", "New Beginnings"],
    description: "House elegance and royal charm to your home with this handcrafted Gemstone Brass Peacock Statue. Known as a symbol of beauty, prosperity and positive energy, this decorative showpiece enhances your living room, entrance or office decor instantly. The detailed gemstone work and premium brass finish make it a perfect gift choice for housewarming, festivals, weddings and special occasions.",
    images: [
      "/images/vibing-mantra/products/gemstone-brass-peacock-1.png"
    ],
    includes: [
      "Handcrafted solid brass peacock statue (approx 650g)",
      "Inlaid natural turquoise and lapis lazuli gemstones",
      "Royal peacock symbolic guidance booklet",
      "Artisan authenticity card"
    ],
    howToUse: [
      "Place near the home entrance, living room, or study desk to channel prosperity and royal charm.",
      "Keep in the Northwest corner to boost luck, or the South direction to enhance status and recognition.",
      "Dust regularly. Use a mild brass polish if natural tarnishing occurs over time.",
      "Clean the gemstone inlay very gently with a damp cotton swab."
    ],
    ingredients: "100% Solid virgin brass with natural gemstone chips (Turquoise, Lapis Lazuli, Coral).",
    careInstructions: "Do not submerge in water. Clean occasionally with brass care products, avoiding the gemstone inlay parts."
  },
  {
    id: "blue-dreamcatcher",
    slug: "blue-dreamcatcher",
    name: "Blue Dreamcatcher",
    category: "Vastu Decor",
    price: 899,
    rating: 4.9,
    badge: "Room Vibe",
    intention: ["Energy", "Calm", "Aesthetic"],
    description: "Bring Positive Energy Home with This Beautiful Dreamcatcher. Perfect for aesthetic rooms, calming corners and good-vibe wall decor. Its dual-ring design and soft indigo shades evoke mental clarity and peaceful rest.",
    images: [
      "/images/vibing-mantra/products/blue-dreamcatcher-1.png"
    ],
    includes: [
      "Handcrafted Premium Blue Dreamcatcher",
      "Soft blue and indigo natural feathers",
      "Beautifully woven dual-ring webbing",
      "Aura alignment & placement guidance card"
    ],
    howToUse: [
      "Hang on your bedroom wall, study corner, or meditation space to invite calming energies.",
      "Place it near a window or door where air flows to gently move the feathers.",
      "Spend a moment focusing on the blue hues to induce mental calmness and calm breathing.",
      "Clean occasionally with a dry soft cloth or light dusting."
    ],
    ingredients: "Woven cotton threads, steel rings, natural dyed feathers, premium wooden beads.",
    careInstructions: "Keep away from high humidity, water, and open fire. Avoid direct harsh sunlight for extended periods to preserve colors."
  },
  {
    id: "sunflower-candle",
    slug: "sunflower-candle",
    name: "Handmade Sunflower Soy Wax Candle | Decorative Bowl Home Decor",
    category: "Candles",
    price: 699,
    rating: 4.9,
    badge: "Aesthetic Decor",
    intention: ["Calm", "Aesthetic", "Abundance"],
    description: "Sunflower Candle in Decorative Bowl 🌻 Bring a beautiful glow and artistic warmth into your home. This stunning centerpiece features handcrafted sunflower wax carvings nestled inside an elegant white concrete bowl, creating a perfect statement decor piece for coffee tables, entryways, or relaxing self-care settings. 💛🕯️ Handmade with natural soy wax and premium fragrance oil.",
    images: [
      "/images/vibing-mantra/products/sunflower-bowl-candle.png"
    ],
    includes: [
      "Handcrafted Sunflower Soy Wax Candle in a luxury white concrete decorative bowl",
      "7 intricately carved yellow sunflower candles with individual wicks",
      "Premium soy wax blend for a clean, slow, and fragrant burn",
      "Reusable decorative bowl that can be repurposed as home decor after use"
    ],
    howToUse: [
      "Place the decorative bowl on a stable, heat-resistant surface away from drafts.",
      "Trim all wicks to 1/4 inch before lighting to ensure a uniform and clean burn.",
      "Light all wicks simultaneously to allow a consistent melt pool across the bowl.",
      "Breathe deeply, relax, and let the warm sunshine energy fill your sacred space."
    ],
    ingredients: "100% natural soy wax, premium botanical sunflower and warm amber fragrance oils, natural lead-free cotton wicks.",
    careInstructions: "Keep out of reach of children and pets. Never leave a lit candle unattended. Store in a cool, dry place."
  }
];
