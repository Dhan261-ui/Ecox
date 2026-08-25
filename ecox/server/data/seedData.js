// Seed data for EcoX Marketplace and AI Recommendations

export const seedUsers = [
  {
    _id: "usr_001",
    name: "Alex Rivera",
    email: "alex@ecox.org",
    password: "$2a$10$X8a3wK3e9FqQ1uE2p3N7e.O0yXlSgT3tX.7XlP3bT8bE9qZ4Q2tZ.", // password123
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    sustainabilityPoints: 1250,
    tier: "Eco Guardian",
    joinedDate: "2024-03-15",
    co2SavedKg: 48.5,
    itemsReused: 14,
    treesEquivalent: 2.4,
    role: "user"
  },
  {
    _id: "usr_002",
    name: "Sarah Chen",
    email: "sarah@ecotech.com",
    password: "$2a$10$X8a3wK3e9FqQ1uE2p3N7e.O0yXlSgT3tX.7XlP3bT8bE9qZ4Q2tZ.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    sustainabilityPoints: 2480,
    tier: "Planet Champion",
    joinedDate: "2023-11-20",
    co2SavedKg: 124.0,
    itemsReused: 38,
    treesEquivalent: 6.2,
    role: "seller"
  }
];

export const seedProducts = [
  {
    _id: "prod_001",
    title: "Refurbished Laptop Pro X - 16GB RAM, 512GB SSD",
    description: "Certified Grade-A refurbished laptop with brand new battery, 100% functional testing, and clean OS install. Packaged in recycled biodegradable packaging.",
    category: "Electronics",
    condition: "Refurbished",
    price: 699.00,
    originalPrice: 1299.00,
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80"
    ],
    sustainabilityScore: 94,
    co2OffsetKg: 312,
    stock: 8,
    featured: true,
    seller: {
      id: "usr_002",
      name: "EcoTech Certified Refurb",
      rating: 4.9,
      reviewsCount: 142,
      verified: true
    },
    specs: {
      "Processor": "Intel Core i7-1185G7",
      "Memory": "16GB LPDDR4x",
      "Storage": "512GB NVMe SSD",
      "Battery Health": "100% Brand New Cell",
      "Warranty": "12 Months EcoX Certified"
    },
    tags: ["Electronics", "Laptops", "Certified Refurbished", "Energy Star"]
  },
  {
    _id: "prod_002",
    title: "Handcrafted Reclaimed Oak Coffee Table",
    description: "Built entirely from salvaged 80-year-old barn timber. Finished with organic beeswax and non-toxic zero-VOC sealant.",
    category: "Furniture",
    condition: "Upcycled",
    price: 249.00,
    originalPrice: 480.00,
    images: [
      "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&auto=format&fit=crop&q=80"
    ],
    sustainabilityScore: 98,
    co2OffsetKg: 85,
    stock: 3,
    featured: true,
    seller: {
      id: "usr_003",
      name: "Heritage Woodworks",
      rating: 4.95,
      reviewsCount: 89,
      verified: true
    },
    specs: {
      "Material": "100% Reclaimed Solid Oak",
      "Finish": "Zero-VOC Organic Beeswax",
      "Dimensions": "110cm x 60cm x 45cm",
      "Origin": "Locally Restored"
    },
    tags: ["Furniture", "Upcycled", "Solid Wood", "Living Room"]
  },
  {
    _id: "prod_003",
    title: "Vintage Denim Workwear Jacket (100% Recycled Cotton)",
    description: "Restored vintage selvedge denim jacket with custom upcycled sashiko embroidery repairs for unmatched character and durability.",
    category: "Fashion",
    condition: "Gently Used",
    price: 89.00,
    originalPrice: 195.00,
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=800&auto=format&fit=crop&q=80"
    ],
    sustainabilityScore: 91,
    co2OffsetKg: 28,
    stock: 5,
    featured: true,
    seller: {
      id: "usr_004",
      name: "Rewind Vintage Vault",
      rating: 4.8,
      reviewsCount: 64,
      verified: true
    },
    specs: {
      "Material": "100% Heavyweight Cotton Denim",
      "Size": "Men's Medium / Unisex Relaxed",
      "Repair Method": "Japanese Sashiko Reinforcement",
      "Water Saved": "7,500 Liters"
    },
    tags: ["Fashion", "Vintage", "Denim", "Zero Waste"]
  },
  {
    _id: "prod_004",
    title: "Restored 1970s City Cruiser Bicycle",
    description: "Completely overhauled vintage 3-speed step-through city cruiser with new puncture-resistant tires, leather saddle, and tuned brakes.",
    category: "Sports",
    condition: "Refurbished",
    price: 320.00,
    originalPrice: 650.00,
    images: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800&auto=format&fit=crop&q=80"
    ],
    sustainabilityScore: 96,
    co2OffsetKg: 140,
    stock: 2,
    featured: true,
    seller: {
      id: "usr_005",
      name: "VeloCycle Revive",
      rating: 4.9,
      reviewsCount: 110,
      verified: true
    },
    specs: {
      "Frame": "Lugged High-Tensile Steel",
      "Gears": "Shimano Nexus 3-Speed Internal",
      "Tires": "Schwalbe Marathon GreenGuard",
      "Accessories": "Wicker Basket + LED Dynamo"
    },
    tags: ["Sports", "Bikes", "Urban Mobility", "Refurbished"]
  },
  {
    _id: "prod_005",
    title: "Upcycled Ceramic & Teak Table Lamp",
    description: "Mid-century ceramic vase converted into a modern dimmable table lamp with FSC-certified teak base and linen shade.",
    category: "Appliances",
    condition: "Upcycled",
    price: 75.00,
    originalPrice: 140.00,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80"
    ],
    sustainabilityScore: 92,
    co2OffsetKg: 22,
    stock: 6,
    featured: false,
    seller: {
      id: "usr_003",
      name: "Heritage Woodworks",
      rating: 4.95,
      reviewsCount: 89,
      verified: true
    },
    specs: {
      "Bulb": "E26 Warm LED Included (A++ Energy)",
      "Cord": "Braided Cotton 2m with Dimmer",
      "Base": "FSC Salvaged Teak"
    },
    tags: ["Home Decor", "Lighting", "Upcycled"]
  },
  {
    _id: "prod_006",
    title: "Organic Wool & Hemp Modular Rug (160x230cm)",
    description: "Woven using un-dyed surplus natural wool and regenerative hemp fibers. Zero chemical dyes or microplastics.",
    category: "Furniture",
    condition: "Like New",
    price: 180.00,
    originalPrice: 340.00,
    images: [
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=800&auto=format&fit=crop&q=80"
    ],
    sustainabilityScore: 95,
    co2OffsetKg: 45,
    stock: 4,
    featured: false,
    seller: {
      id: "usr_006",
      name: "Terra Living Co.",
      rating: 4.88,
      reviewsCount: 52,
      verified: true
    },
    specs: {
      "Fiber": "70% Surplus Wool, 30% Raw Hemp",
      "Weave": "Flatweave Reversible",
      "Care": "Spot clean with organic castile soap"
    },
    tags: ["Furniture", "Rugs", "Natural Materials"]
  }
];

export const seedServices = [
  {
    _id: "srv_001",
    name: "GreenFix Electronics & Appliance Repair",
    type: "Repair Center",
    category: "Electronics",
    rating: 4.9,
    reviewsCount: 312,
    distanceKm: "1.2 km",
    address: "42 Eco Avenue, Downtown Green District",
    phone: "+1 (555) 234-7890",
    website: "https://greenfixrepair.org",
    verified: true,
    servicesOffered: ["Laptop component repair", "Screen replacement", "Battery restoration", "Soldering"]
  },
  {
    _id: "srv_002",
    name: "GoodWill & Community Reuse Hub",
    type: "Donation Center",
    category: "All",
    rating: 4.8,
    reviewsCount: 540,
    distanceKm: "2.5 km",
    address: "108 Harvest Lane, Central Square",
    phone: "+1 (555) 876-5432",
    website: "https://communityreuse.org",
    verified: true,
    servicesOffered: ["Doorstep drop-off", "Tax deductible receipts", "Clothing donation", "Furniture pickup"]
  },
  {
    _id: "srv_003",
    name: "Circular Tech E-Waste Facility",
    type: "Certified Recycler",
    category: "Electronics",
    rating: 4.95,
    reviewsCount: 180,
    distanceKm: "3.8 km",
    address: "88 Sustainability Way, Industrial Eco Park",
    phone: "+1 (555) 345-6789",
    website: "https://circulartech.org",
    verified: true,
    servicesOffered: ["R2 Certified E-Waste", "Data destruction", "Precious metal recovery", "Free drop box"]
  },
  {
    _id: "srv_004",
    name: "ThreadCraft Tailoring & Alteration Studio",
    type: "Repair Center",
    category: "Fashion",
    rating: 4.9,
    reviewsCount: 95,
    distanceKm: "1.8 km",
    address: "15 Artisan Alley, North End",
    phone: "+1 (555) 456-7890",
    website: "https://threadcraft.org",
    verified: true,
    servicesOffered: ["Denim repair & patching", "Upcycling alterations", "Zipper replacement", "Visible mending"]
  }
];

export const seedImpact = {
  global: {
    co2SavedKg: 148520,
    wasteReducedKg: 89400,
    productsReused: 12450,
    treesEquivalent: 7426,
    activeChampions: 3820
  },
  monthlyTrends: [
    { month: "Jan", co2: 8400, items: 680, waste: 4200 },
    { month: "Feb", co2: 9800, items: 790, waste: 5100 },
    { month: "Mar", co2: 12100, items: 940, waste: 6800 },
    { month: "Apr", co2: 14500, items: 1120, waste: 7900 },
    { month: "May", co2: 17200, items: 1350, waste: 9400 },
    { month: "Jun", co2: 21400, items: 1680, waste: 12100 },
    { month: "Jul", co2: 26800, items: 2050, waste: 15300 },
    { month: "Aug", co2: 38320, items: 2840, waste: 28600 }
  ],
  categoryBreakdown: [
    { name: "Electronics", value: 42, color: "#10b981" },
    { name: "Furniture", value: 28, color: "#059669" },
    { name: "Fashion & Apparel", value: 18, color: "#34d399" },
    { name: "Appliances & Tools", value: 12, color: "#6ee7b7" }
  ]
};

export const sampleScans = [
  {
    id: "sample_laptop",
    title: "MacBook Air 13-inch (Cracked Screen / Good Logic Board)",
    type: "Electronics",
    condition: "Minor Damage",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80",
    recommendation: "Repair",
    secondaryAction: "Resell",
    confidence: 94,
    estimatedValue: "$350 - $420",
    repairCost: "$95 - $130",
    co2SavedKg: 185.4,
    wasteSavedKg: 1.4,
    treesEquivalent: 9.2,
    reasoning: "The internal logic board and battery have over 85% healthy lifespan remaining. Replacing the display panel yields a 4.2x ROI compared to e-waste disposal."
  },
  {
    id: "sample_chair",
    title: "Mid-Century Teak Armchair (Worn Cushion)",
    type: "Furniture",
    condition: "Cosmetic Wear",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&auto=format&fit=crop&q=80",
    recommendation: "Reuse",
    secondaryAction: "Resell",
    confidence: 98,
    estimatedValue: "$180 - $240",
    repairCost: "$35 (Re-upholstery)",
    co2SavedKg: 78.0,
    wasteSavedKg: 14.2,
    treesEquivalent: 3.8,
    reasoning: "Solid hardwood frame has zero structural defects. Re-upholstering with recycled linen will restore premium showroom condition."
  },
  {
    id: "sample_jacket",
    title: "Vintage Selvedge Denim Jacket",
    type: "Fashion",
    condition: "Gently Used",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80",
    recommendation: "Resell",
    secondaryAction: "Donate",
    confidence: 92,
    estimatedValue: "$85 - $110",
    repairCost: "$0",
    co2SavedKg: 34.5,
    wasteSavedKg: 1.1,
    treesEquivalent: 1.7,
    reasoning: "High market demand for authentic vintage cotton denim. High resale turnover index within 5 days on EcoX Marketplace."
  },
  {
    id: "sample_phone",
    title: "Old Android Smartphone (Non-booting / Swollen Battery)",
    type: "Electronics",
    condition: "Faulty / Degraded",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80",
    recommendation: "Recycle",
    secondaryAction: "Repair",
    confidence: 96,
    estimatedValue: "$20 - $35",
    repairCost: "Not Economical",
    co2SavedKg: 42.0,
    wasteSavedKg: 0.2,
    treesEquivalent: 2.1,
    reasoning: "Battery degradation poses safety risks. Contains valuable rare earth minerals (Gold, Cobalt, Lithium) recoverable through certified R2 recycling partners."
  }
];
