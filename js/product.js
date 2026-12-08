/* ==========================================================================
   IMMACULATE BABIES - PRODUCT CATALOG DATA (32 PRODUCTS)
   ========================================================================== */

const PRODUCTS = [
  // --- BABY COLLECTION (8 Products) ---
  {
    id: 1,
    name: "Organic Cotton Newborn Layette Set",
    category: "Baby",
    subCategory: "Baby clothes",
    ageGroup: "Babies",
    price: 24500,
    oldPrice: 30000,
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 42,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    sizes: ["0-3M", "3-6M", "6-12M"],
    colors: ["Blush Pink", "Cream", "Sky Blue"],
    specs: { Material: "100% GOTS Organic Cotton", Wash: "Machine Wash Cold", Origin: "Imported" },
    description: "Ultra-soft, breathable 5-piece organic cotton layette set designed for delicate newborn skin. Includes bodysuit, footed pants, cap, and mittens."
  },
  {
    id: 2,
    name: "Rosebud Velvet Smocked Baby Dress",
    category: "Baby",
    subCategory: "Baby clothes",
    ageGroup: "Babies",
    price: 18500,
    oldPrice: 23000,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 31,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    sizes: ["6-12M", "12-18M", "18-24M"],
    colors: ["Dusty Rose", "Ivory"],
    specs: { Material: "Cotton Velvet & Lace Trim", Closure: "Back Pearl Buttons" },
    description: "Hand-smocked ceremonial baby dress with gentle cotton lining, ideal for dedications, birthdays, and family portraits."
  },
  {
    id: 3,
    name: "Soft-Sole Suede Baby Loafers",
    category: "Baby",
    subCategory: "Baby shoes",
    ageGroup: "Babies",
    price: 12000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.7,
    reviewsCount: 19,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    sizes: ["0-6M", "6-12M", "12-18M"],
    colors: ["Tan", "Cream", "Blush Pink"],
    specs: { Sole: "Anti-slip Flex Suede", Upper: "Vegan Microfiber Suede" },
    description: "Lightweight crib and first-walker shoes engineered to support natural foot development with non-slip grip pads."
  },
  {
    id: 4,
    name: "Quilted Multi-Pocket Diaper Tote Bag",
    category: "Baby",
    subCategory: "Baby bags",
    ageGroup: "Adults",
    price: 38000,
    oldPrice: 45000,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 54,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    sizes: ["One Size"],
    colors: ["Champagne Beige", "Charcoal", "Rose"],
    specs: { Capacity: "28 Liters", Features: "3 Insulated Bottle Pockets + Changing Mat" },
    description: "Water-resistant luxury diaper bag with thermal bottle holders, stroller straps, and a foldable wipe-clean changing pad."
  },
  {
    id: 5,
    name: "Silicone BPA-Free Baby Feeding Set",
    category: "Baby",
    subCategory: "Feeding accessories",
    ageGroup: "Babies",
    price: 16500,
    oldPrice: 20000,
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 27,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["Standard Set"],
    colors: ["Sage Green", "Blush Pink", "Warm Sand"],
    specs: { Material: "100% Food-Grade Platinum Silicone", Safe: "Microwave & Dishwasher Safe" },
    description: "Complete 6-piece weaning set with suction divided plate, spill-proof bowl, adjustable bib, sippy cup, and soft spoons."
  },
  {
    id: 6,
    name: "Heirloom Knitted Cellular Baby Blanket",
    category: "Baby",
    subCategory: "Baby blankets",
    ageGroup: "Babies",
    price: 15000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 38,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    sizes: ["100cm x 80cm"],
    colors: ["Cream", "Blush Pink", "Dove Grey"],
    specs: { Material: "Combed Cotton Knit", Weight: "All-Season Breathable" },
    description: "Temperature-regulating cellular weave blanket that keeps babies cozy in air-conditioned rooms without overheating."
  },
  {
    id: 7,
    name: "Woven Rattan Nursery Storage Basket",
    category: "Baby",
    subCategory: "Nursery items",
    ageGroup: "Babies",
    price: 22000,
    oldPrice: 26000,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.6,
    reviewsCount: 14,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    sizes: ["Medium", "Large"],
    colors: ["Natural Rattan", "Whitewash"],
    specs: { Dimensions: "40cm x 35cm", Material: "Handwoven Natural Seagrass" },
    description: "Elegant woven nursery hamper for organizing baby toys, extra diapers, and folded blankets."
  },
  {
    id: 8,
    name: "Grosgrain Bow Headband & Socks Trio",
    category: "Baby",
    subCategory: "Baby accessories",
    ageGroup: "Babies",
    price: 8500,
    oldPrice: 10500,
    image: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.7,
    reviewsCount: 22,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["0-12M", "1-3Y"],
    colors: ["Rose Mix", "Neutral Gold"],
    specs: { Band: "Soft Stretchy Nylon", Pack: "3 Headbands + 3 Lace Socks" },
    description: "Gentle mark-free nylon headbands paired with frilly combed-cotton ankle socks."
  },

  // --- FASHION (8 Products) ---
  {
    id: 9,
    name: "Women's Pleated Satin Midi Dress",
    category: "Fashion",
    subCategory: "Women's clothing",
    ageGroup: "Adults",
    price: 42000,
    oldPrice: 52000,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 63,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Champagne Rose", "Emerald", "Black"],
    specs: { Fabric: "Silk-Touch Crepe Satin", Fit: "A-Line Belted Waist" },
    description: "Graceful pleated midi dress with a detachable waist tie, tailored for Sunday outings, brunches, and evening occasions."
  },
  {
    id: 10,
    name: "Men's Tailored Linen Blend Casual Shirt",
    category: "Fashion",
    subCategory: "Men's clothing",
    ageGroup: "Adults",
    price: 29500,
    oldPrice: 35000,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.7,
    reviewsCount: 41,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Off-White", "Navy Blue", "Sand"],
    specs: { Fabric: "55% Linen, 45% Cotton", Collar: "Modern Spread Collar" },
    description: "Breathable Nigerian-weather-friendly linen-cotton shirt with mother-of-pearl buttons and a sharp tailored drape."
  },
  {
    id: 11,
    name: "Boys' Smart Chino & Polo Two-Piece Set",
    category: "Fashion",
    subCategory: "Children's clothing",
    ageGroup: "Children",
    price: 21500,
    oldPrice: 25000,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 29,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-12Y"],
    colors: ["Navy & Khaki", "Burgundy & Cream"],
    specs: { Fabric: "Pique Cotton & Stretch Twill", Waist: "Adjustable Inner Elastic" },
    description: "Crisp short-sleeve pique polo paired with durable stretch chino trousers for active young boys."
  },
  {
    id: 12,
    name: "Girls' Floral Tulle Party Dress",
    category: "Fashion",
    subCategory: "Children's clothing",
    ageGroup: "Children",
    price: 26000,
    oldPrice: 32000,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 47,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    colors: ["Blush Pink", "Lavender"],
    specs: { Lining: "100% Cotton Underskirt", Detail: "3D Embroidered Petals" },
    description: "Twirl-worthy layered tulle dress with a soft cotton bodice so she stays comfortable all celebration long."
  },
  {
    id: 13,
    name: "Teen Urban Varsity Bomber Jacket",
    category: "Fashion",
    subCategory: "Teen clothing",
    ageGroup: "Teenagers",
    price: 34000,
    oldPrice: 40000,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.7,
    reviewsCount: 25,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black & Cream", "Forest Green"],
    specs: { Material: "Brushed Fleece & Ribbed Cuffs", Fit: "Relaxed Unisex Teen" },
    description: "Lightweight collegiate bomber jacket crafted for teenagers who want effortless everyday style."
  },
  {
    id: 14,
    name: "Teen High-Waist Wide-Leg Denim Jeans",
    category: "Fashion",
    subCategory: "Teen clothing",
    ageGroup: "Teenagers",
    price: 27500,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.6,
    reviewsCount: 18,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["26", "28", "30", "32"],
    colors: ["Vintage Blue", "Washed Black"],
    specs: { Denim: "11oz Comfort-Stretch Cotton Denim" },
    description: "Structured yet flexible wide-leg jeans built for comfort and durability."
  },
  {
    id: 15,
    name: "Classic Leather Court Sneakers",
    category: "Fashion",
    subCategory: "Shoes",
    ageGroup: "Adults",
    price: 39500,
    oldPrice: 46000,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 36,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: ["Pure White", "White/Gold"],
    specs: { Upper: "Full-Grain Smooth Leather", Insole: "Memory Foam Cushion" },
    description: "Minimalist low-top sneakers that pair seamlessly with dresses, chinos, or denim."
  },
  {
    id: 16,
    name: "Gold-Plated Pearl Hoop & Silk Scarf Set",
    category: "Fashion",
    subCategory: "Fashion accessories",
    ageGroup: "Adults",
    price: 14500,
    oldPrice: 18000,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 21,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    sizes: ["One Size"],
    colors: ["Gold & Rose Print"],
    specs: { Plating: "18K Tarnish-Resistant Gold Plating", Scarf: "70cm x 70cm Mulberry Silk Feel" },
    description: "Gift-boxed accessory duo featuring hypoallergenic freshwater pearl hoops and a botanical hair/neck scarf."
  },

  // --- BAGS (6 Products) ---
  {
    id: 17,
    name: "Ergonomic Orthopedic Kids School Backpack",
    category: "Bags",
    subCategory: "School bags",
    ageGroup: "Children",
    price: 23000,
    oldPrice: 28000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 68,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    sizes: ["Primary (6-10Y)", "Secondary (11-16Y)"],
    colors: ["Navy Blue", "Rose Pink", "Charcoal"],
    specs: { Material: "Waterproof Oxford Nylon", Support: "Padded Spine Airflow Mesh" },
    description: "Spine-friendly school bag with reflective safety strips, reinforced bottom, and dedicated tablet/book dividers."
  },
  {
    id: 18,
    name: "Structured Top-Handle Leather Handbag",
    category: "Bags",
    subCategory: "Handbags",
    ageGroup: "Adults",
    price: 48500,
    oldPrice: 58000,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 49,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    sizes: ["Medium"],
    colors: ["Blush Nude", "Black", "Cognac"],
    specs: { Material: "Pebbled Microfiber Leather", Hardware: "Brushed Gold Turnlock" },
    description: "Timeless structured handbag with a detachable crossbody strap and three interior zippered compartments."
  },
  {
    id: 19,
    name: "Anti-Theft USB Laptop & Campus Backpack",
    category: "Bags",
    subCategory: "Backpacks",
    ageGroup: "Teenagers",
    price: 31000,
    oldPrice: 36500,
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.7,
    reviewsCount: 33,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["Fits up to 16\" Laptop"],
    colors: ["Slate Grey", "Black"],
    specs: { Port: "External USB Charging Pass-Through", Material: "Water-Repellent Canvas" },
    description: "Sleek commuter and university backpack with hidden rear passport pocket and shockproof laptop sleeve."
  },
  {
    id: 20,
    name: "Weekender Canvas & Leather Duffel Travel Bag",
    category: "Bags",
    subCategory: "Travel bags",
    ageGroup: "Adults",
    price: 54000,
    oldPrice: 65000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 27,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["45L Cabin Size"],
    colors: ["Sand & Tan", "Olive & Brown"],
    specs: { Feature: "Separate Bottom Shoe Compartment", Strap: "Trolley Sleeve + Padded Strap" },
    description: "Cabin-approved weekend travel duffel with a dedicated zippered shoe compartment and heavy-duty brass zippers."
  },
  {
    id: 21,
    name: "Convertible Maternity Backpack & Crib Bag",
    category: "Bags",
    subCategory: "Baby bags",
    ageGroup: "Adults",
    price: 41000,
    oldPrice: 49000,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 44,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    sizes: ["Large"],
    colors: ["Dusty Pink", "Light Grey"],
    specs: { Feature: "Unfolds into Portable Bassinet", Pockets: "14 Organizer Pockets" },
    description: "Innovative travel baby backpack that expands into a shaded, cushioned nap station for on-the-go parents."
  },
  {
    id: 22,
    name: "Mini Quilted Chain Crossbody Bag",
    category: "Bags",
    subCategory: "Handbags",
    ageGroup: "Teenagers",
    price: 24000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.6,
    reviewsCount: 17,
    isNew: false,
    isBestSeller: false,
    inStock: false,
    sizes: ["Compact"],
    colors: ["Rose Gold", "Cream"],
    specs: { Strap: "Interwoven Chain & Leather Strap" },
    description: "Chic evening and weekend crossbody bag sized to hold your phone, cardholder, and keys."
  },

  // --- WATCHES (5 Products) ---
  {
    id: 23,
    name: "Men's Chronograph Stainless Steel Watch",
    category: "Watches",
    subCategory: "Men's watches",
    ageGroup: "Adults",
    price: 68000,
    oldPrice: 82000,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 52,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    sizes: ["42mm Case"],
    colors: ["Silver/Blue Dial", "Two-Tone Gold"],
    specs: { Movement: "Japanese Quartz Chronograph", WaterResistance: "5 ATM (50m)", Glass: "Scratch-Resistant Mineral" },
    description: "Precision-crafted executive timepiece featuring luminous hands, date window, and solid 316L stainless steel links."
  },
  {
    id: 24,
    name: "Women's Rose Gold Mesh Minimalist Watch",
    category: "Watches",
    subCategory: "Women's watches",
    ageGroup: "Adults",
    price: 46500,
    oldPrice: 55000,
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 61,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    sizes: ["34mm Case"],
    colors: ["Rose Gold", "Champagne Gold"],
    specs: { Dial: "Mother-of-Pearl", Strap: "Adjustable Milanese Mesh" },
    description: "Delicate mother-of-pearl dial framed by a slim rose-gold bezel, presented in a velvet gift box."
  },
  {
    id: 25,
    name: "Kids' Waterproof Digital & Analog Learning Watch",
    category: "Watches",
    subCategory: "Children's watches",
    ageGroup: "Children",
    price: 13500,
    oldPrice: 16000,
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 39,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["Adjustable Kids Strap"],
    colors: ["Pastel Pink", "Navy Blue", "Mint"],
    specs: { Strap: "Soft Hypoallergenic Silicone", Features: "LED Nightlight, Alarm, Stopwatch" },
    description: "Shockproof, splash-resistant watch with clear numbered dial designed to help children master telling time."
  },
  {
    id: 26,
    name: "Men's Classic Brown Leather Dress Watch",
    category: "Watches",
    subCategory: "Men's watches",
    ageGroup: "Adults",
    price: 52000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.7,
    reviewsCount: 24,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["40mm Case"],
    colors: ["Espresso Leather / White Dial"],
    specs: { Strap: "Genuine Italian Calfskin", Thickness: "7.5mm Ultra-Slim" },
    description: "Refined dress watch that slips effortlessly under a shirt cuff for formal events and business meetings."
  },
  {
    id: 27,
    name: "Teen Sport Fitness & Step-Tracker Smartwatch",
    category: "Watches",
    subCategory: "Children's watches",
    ageGroup: "Teenagers",
    price: 36000,
    oldPrice: 42000,
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.7,
    reviewsCount: 28,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    sizes: ["Standard"],
    colors: ["Rose Pink", "Midnight Black"],
    specs: { Battery: "Up to 10 Days", WaterResistance: "IP68 Waterproof" },
    description: "Lightweight AMOLED fitness watch with step counter, sleep tracking, and customizable watch faces."
  },

  // --- MATS & RUGS (5 Products) ---
  {
    id: 28,
    name: "Extra-Thick Foldable XPE Baby Crawling Play Mat",
    category: "Mats",
    subCategory: "Play mats",
    ageGroup: "Babies",
    price: 34500,
    oldPrice: 41000,
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.9,
    reviewsCount: 73,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    sizes: ["180cm x 200cm (1.5cm Thick)"],
    colors: ["Nordic Reversible Print"],
    specs: { Material: "Non-Toxic Odorless XPE Foam", Cleaning: "100% Waterproof Wipe-Clean" },
    description: "Cushioned, shock-absorbing reversible play mat that protects crawling babies and toddlers from hard tile floors."
  },
  {
    id: 29,
    name: "Plush Faux-Fur Cloud Bedroom Area Rug",
    category: "Mats",
    subCategory: "Bedroom mats",
    ageGroup: "Adults",
    price: 45000,
    oldPrice: 54000,
    image: "https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 46,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    sizes: ["160cm x 230cm", "200cm x 300cm"],
    colors: ["Ivory Cream", "Blush Rose", "Warm Taupe"],
    specs: { PileHeight: "3.5cm Velvet Shag", Backing: "Anti-Slip Dot Grip" },
    description: "Luxuriously dense velvet-shag bedroom rug that adds warmth, sound insulation, and elegance to bedrooms and nurseries."
  },
  {
    id: 30,
    name: "Quilted Organic Cotton Padded Baby Tummy-Time Mat",
    category: "Mats",
    subCategory: "Baby mats",
    ageGroup: "Babies",
    price: 19500,
    oldPrice: 24000,
    image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 32,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["110cm Diameter"],
    colors: ["Blush Petal", "Sage Leaf"],
    specs: { Surface: "100% Cotton Muslin", Care: "Machine Washable" },
    description: "Soft circular padded activity mat ideal for infant tummy time, nursery decor, and indoor picnics."
  },
  {
    id: 31,
    name: "Woven Geometric Living Room Floor Rug",
    category: "Mats",
    subCategory: "Floor mats",
    ageGroup: "Adults",
    price: 58000,
    oldPrice: 68000,
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.7,
    reviewsCount: 23,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    sizes: ["160cm x 230cm", "200cm x 290cm"],
    colors: ["Cream & Charcoal", "Terracotta & Sand"],
    specs: { Weave: "Low-Pile Stain-Resistant Chenille" },
    description: "Family-friendly low-pile living room rug designed to resist spills and handle high foot traffic effortlessly."
  },
  {
    id: 32,
    name: "Memory Foam Non-Slip Bathroom & Bedside Mat Set",
    category: "Mats",
    subCategory: "Floor mats",
    ageGroup: "Adults",
    price: 16000,
    oldPrice: 19500,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=80"
    ],
    rating: 4.8,
    reviewsCount: 35,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    sizes: ["2-Piece Set (50x80cm + 40x60cm)"],
    colors: ["Dusty Rose", "Cream", "Dove Grey"],
    specs: { Core: "High-Density Slow-Rebound Memory Foam", Backing: "PVC Non-Skid Base" },
    description: "Ultra-absorbent microfiber memory foam mats that cushion every step beside your bed or shower."
  }
];

// Format Currency in Nigerian Naira (₦)
function formatNaira(amount) {
  return "₦" + Number(amount).toLocaleString("en-NG");
}

// Calculate Discount Percentage
function getDiscountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}