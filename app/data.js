// Biggest Drops Leaderboard — deal data.
// Every price below was checked against Black Friday 2026 coverage
// (MacRumors, 9to5Mac, CNN Underscored, Popular Science, Product Bible,
// Polygon, The Shortcut, Tom's Guide roundups) on 28 Nov 2026, the
// morning of Black Friday itself. "was" is the retailer's own listed
// usual price; "flag" calls out where that usual price looks inflated.
// Store links go to the retailer's homepage — the deal itself is named
// exactly so it can be found in one search on that store.
window.BIGGEST_DROPS = {
  checkedAt: "28 Nov 2026, 02:00 WIB",
  checkedDay: "Black Friday, 28 Nov 2026",
  deals: [
    // ---- Tech ----
    { name: "Apple AirPods Pro 3", store: "Amazon", url: "https://www.amazon.com", price: 149, was: 249, cat: "Tech", flag: "all-time low", note: "$100 off; Amazon's lowest ever for Pro 3." },
    { name: "Apple AirTag 2 (1-pack)", store: "Amazon", url: "https://www.amazon.com", price: 18, was: 29, cat: "Tech", flag: "all-time low", note: "Best Buy and Amazon both at $18." },
    { name: "Apple Watch SE 3 (40mm GPS)", store: "Amazon", url: "https://www.amazon.com", price: 179, was: 249, cat: "Tech", flag: "all-time low", note: "First discount of the season on the SE 3." },
    { name: "Apple Watch Series 12 (42mm GPS)", store: "Amazon", url: "https://www.amazon.com", price: 299, was: 399, cat: "Tech", flag: "verified", note: "$100 off the new Series 12." },
    { name: "Apple Watch Ultra 3", store: "Best Buy", url: "https://www.bestbuy.com", price: 549, was: 799, cat: "Tech", flag: "verified", note: "$250 off at Best Buy." },
    { name: "Apple AirPods Max 2", store: "Amazon", url: "https://www.amazon.com", price: 419, was: 549, cat: "Tech", flag: "verified", note: "$130 off the new Max 2." },
    { name: "Beats 360 Wireless Headphones", store: "Amazon", url: "https://www.amazon.com", price: 249, was: 349, cat: "Tech", flag: "all-time low", note: "Brand-new Beats 360, $100 off." },
    { name: "MacBook Air 13-inch (M5, 16GB/512GB)", store: "Amazon", url: "https://www.amazon.com", price: 999, was: 1299, cat: "Tech", flag: "verified", note: "$300 off Apple's list price." },
    { name: "MacBook Air 15-inch (M5, 16GB/512GB)", store: "Amazon", url: "https://www.amazon.com", price: 1199, was: 1499, cat: "Tech", flag: "verified", note: "$300 off Apple's list price." },
    { name: "MacBook Neo (8GB/256GB)", store: "Amazon", url: "https://www.amazon.com", price: 599, was: 699, cat: "Tech", flag: "verified", note: "Cheapest Mac in the sale." },
    { name: "iPad mini OLED (A20 Pro)", store: "Amazon", url: "https://www.amazon.com", price: 599, was: 699, cat: "Tech", flag: "all-time low", note: "New OLED iPad mini, $100 off." },
    { name: "Dell XPS 13 (Core 5, 8GB/256GB)", store: "Dell", url: "https://www.dell.com", price: 549.99, was: 749.99, cat: "Tech", flag: "verified", note: "Dell direct, $200 off est. value." },
    { name: "Lenovo IdeaPad Slim 3x (Snapdragon X)", store: "Best Buy", url: "https://www.bestbuy.com", price: 500, was: 850, cat: "Tech", flag: "verified", note: "15.3-inch, 16GB RAM, $350 off." },
    { name: "HP OmniBook 5 16 (Snapdragon X, 16GB)", store: "Amazon", url: "https://www.amazon.com", price: 699.99, was: 1099.99, cat: "Tech", flag: "inflated-list", note: "Was-price is a strikethrough, not the recent street price — real saving is smaller than 36% suggests." },
    { name: "Acer Nitro V 16 (RTX 5060)", store: "Best Buy", url: "https://www.bestbuy.com", price: 1050, was: 1800, cat: "Tech", flag: "inflated-list", note: "List price looks inflated; even so $1,050 is the cheapest RTX 5060 laptop in the sale." },
    { name: "Lenovo LOQ 15.6-inch (RTX 5050)", store: "Best Buy", url: "https://www.bestbuy.com", price: 1049.99, was: 1499.99, cat: "Tech", flag: "verified", note: "Gaming laptop, $450 off." },
    { name: "Microsoft Surface Laptop 13.8-inch", store: "Amazon", url: "https://www.amazon.com", price: 899.99, was: 1199.99, cat: "Tech", flag: "verified", note: "Snapdragon X Elite, 16GB/256GB." },
    // ---- TV ----
    { name: "LG B6E 55-inch OLED 4K TV", store: "Best Buy", url: "https://www.bestbuy.com", price: 699.99, was: 1399.99, cat: "TV", flag: "verified", note: "Cheapest current-year OLED in the sale — half price." },
    { name: "LG B6 65-inch OLED 4K TV", store: "Amazon", url: "https://www.amazon.com", price: 999.99, was: 1999.99, cat: "TV", flag: "verified", note: "65-inch OLED for under $1,000." },
    { name: "LG B6 48-inch OLED 4K TV", store: "Best Buy", url: "https://www.bestbuy.com", price: 599.99, was: 1199.99, cat: "TV", flag: "verified", note: "Lowest-priced OLED on this board." },
    { name: "Hisense U7 75-inch Mini LED TV", store: "Amazon", url: "https://www.amazon.com", price: 997.99, was: 1999.99, cat: "TV", flag: "verified", note: "75-inch for under $1,000." },
    { name: "Sony BRAVIA 6 65-inch OLED 4K TV", store: "Amazon", url: "https://www.amazon.com", price: 1198, was: 1999.99, cat: "TV", flag: "verified", note: "Google TV with Gemini, $802 off." },
    { name: "Samsung S90H 65-inch OLED 4K TV", store: "Amazon", url: "https://www.amazon.com", price: 1397.99, was: 2699.99, cat: "TV", flag: "inflated-list", note: "Was-price is a reference value; this set sold near $1,900 before the sale, so the true drop is closer to 26%." },
    { name: "LG C6 65-inch OLED evo 4K TV", store: "Amazon", url: "https://www.amazon.com", price: 1399.99, was: 2699.99, cat: "TV", flag: "inflated-list", note: "Same pattern as the S90H: reference was-price overstates the drop." },
    { name: "Samsung The Frame 65-inch (2026)", store: "Samsung", url: "https://www.samsung.com", price: 999.99, was: 1499.99, cat: "TV", flag: "verified", note: "$500 off the 2026 Frame." },
    { name: "Sony BRAVIA 8 65-inch OLED TV", store: "Sony", url: "https://www.sony.com", price: 1599.99, was: 1999.99, cat: "TV", flag: "verified", note: "$400 off Sony's own store." },
    { name: "TCL 55-inch Mini LED Smart TV", store: "Best Buy", url: "https://www.bestbuy.com", price: 479.99, was: 799.99, cat: "TV", flag: "verified", note: "Budget big-screen pick, $320 off." },
    // ---- Audio ----
    { name: "Bose QuietComfort Headphones (1st gen)", store: "Amazon", url: "https://www.amazon.com", price: 169, was: 359, cat: "Audio", flag: "verified", note: "53% off the 2023 flagship — the deepest audio cut we found." },
    { name: "Beats Studio Pro", store: "Amazon", url: "https://www.amazon.com", price: 139.95, was: 299.99, cat: "Audio", flag: "verified", note: "53% off; USB-C lossless audio." },
    { name: "Beats Solo 4", store: "Amazon", url: "https://www.amazon.com", price: 99.95, was: 199.95, cat: "Audio", flag: "verified", note: "Exactly half price." },
    { name: "Sony WH-CH530 On-Ear Headphones", store: "Amazon", url: "https://www.amazon.com", price: 38, was: 69.99, cat: "Audio", flag: "verified", note: "Cheapest name-brand headphones in the sale." },
    { name: "Sony WH-1000XM4C", store: "Amazon", url: "https://www.amazon.com", price: 198, was: 299.99, cat: "Audio", flag: "verified", note: "Last-gen flagship noise cancelling for $198." },
    { name: "Sennheiser Momentum 4", store: "Amazon", url: "https://www.amazon.com", price: 199.95, was: 299.99, cat: "Audio", flag: "verified", note: "$100 off." },
    { name: "Sony WH-1000XM6", store: "Amazon", url: "https://www.amazon.com", price: 348, was: 459.99, cat: "Audio", flag: "all-time low", note: "Record low on Sony's current flagship." },
    { name: "JBL Charge 6 Speaker", store: "Amazon", url: "https://www.amazon.com", price: 139.95, was: 199.95, cat: "Audio", flag: "verified", note: "30% off the portable speaker." },
    { name: "Bose SoundLink Flex (2nd Gen)", store: "Amazon", url: "https://www.amazon.com", price: 99, was: 159, cat: "Audio", flag: "verified", note: "Waterproof, floats, $60 off." },
    { name: "JBL Flip 7 Speaker", store: "Amazon", url: "https://www.amazon.com", price: 99.95, was: 149.95, cat: "Audio", flag: "verified", note: "A third off." },
    // ---- Gaming ----
    { name: "Resident Evil Requiem (PS5)", store: "Walmart", url: "https://www.walmart.com", price: 30, was: 69.99, cat: "Gaming", flag: "verified", note: "The year's horror hit at its lowest price yet." },
    { name: "Assassin's Creed Black Flag Resynced (PS5)", store: "Amazon", url: "https://www.amazon.com", price: 30, was: 60, cat: "Gaming", flag: "all-time low", note: "Half price, all-time low." },
    { name: "Xbox Wireless Controller, Forza Horizon 6 LE", store: "Walmart", url: "https://www.walmart.com", price: 49, was: 84, cat: "Gaming", flag: "verified", note: "$35 off the limited edition pad." },
    { name: "Donkey Kong Bananza (Switch 2)", store: "Amazon", url: "https://www.amazon.com", price: 49, was: 69, cat: "Gaming", flag: "verified", note: "Lowest price ever for the Switch 2 hit." },
    { name: "Metroid Prime 4: Beyond (Switch 2)", store: "Amazon", url: "https://www.amazon.com", price: 49, was: 70, cat: "Gaming", flag: "verified", note: "$21 off." },
    { name: "Sony DualSense Controller (PS5)", store: "Amazon", url: "https://www.amazon.com", price: 54, was: 74.99, cat: "Gaming", flag: "verified", note: "$20 off at Amazon and most retailers." },
    { name: "Acer Nitro VG277U QD-OLED Monitor (27-inch, 240Hz)", store: "Walmart", url: "https://www.walmart.com", price: 269, was: 349, cat: "Gaming", flag: "verified", note: "First 1440p OLED monitor under $300." },
    { name: "Nintendo Switch 2 + Mario Kart World Bundle", store: "Amazon", url: "https://www.amazon.com", price: 499.99, was: 549.99, cat: "Gaming", flag: "small-drop", note: "Only 9% off — but it is the only real console deal of Black Friday 2026, and the game + 3 months online are effectively free." },
    // ---- Home ----
    { name: "Shark PowerDetect Robot Vacuum + Mop", store: "Walmart", url: "https://www.walmart.com", price: 499.99, was: 999.99, cat: "Home", flag: "verified", note: "Exactly half price; self-washing mop base." },
    { name: "Dyson V8 Cyclone Cordless Vacuum", store: "Amazon", url: "https://www.amazon.com", price: 279, was: 449.99, cat: "Home", flag: "verified", note: "Best-value Dyson, $171 off." },
    { name: "Dyson V12 Detect Slim", store: "Walmart", url: "https://www.walmart.com", price: 449.99, was: 729.99, cat: "Home", flag: "verified", note: "$280 off at Walmart." },
    { name: "Dyson PencilVac Fluffycones", store: "Walmart", url: "https://www.walmart.com", price: 280, was: 450, cat: "Home", flag: "verified", note: "Dyson's lightest vacuum, $170 off." },
    { name: "Dyson V15 Detect Cordless Vacuum", store: "Amazon", url: "https://www.amazon.com", price: 599, was: 849.99, cat: "Home", flag: "verified", note: "$251 off Dyson's most powerful Detect." },
    { name: "Dyson Airwrap i.d. Multi-Styler", store: "Amazon", url: "https://www.amazon.com", price: 499, was: 599.99, cat: "Home", flag: "small-drop", note: "Only 17% off — the Airwrap barely discounts, ever. Still the cheapest we found." },
    // ---- Kitchen ----
    { name: "Cuisinart 7-in-1 Air Fryer Toaster Oven", store: "Target", url: "https://www.target.com", price: 99.99, was: 229.99, cat: "Kitchen", flag: "verified", note: "Biggest kitchen cut on the board: 57% off." },
    { name: "Lodge 5-Piece Cast Iron Cookware Set", store: "Walmart", url: "https://www.walmart.com", price: 89.99, was: 186.57, cat: "Kitchen", flag: "verified", note: "52% off, pre-seasoned." },
    { name: "Instant Pot Vortex Plus Mini Air Fryer (4-qt)", store: "Amazon", url: "https://www.amazon.com", price: 66.49, was: 129.99, cat: "Kitchen", flag: "verified", note: "49% off the mini air fryer." },
    { name: "Ninja Air Fryer Pro XL (6.5-qt)", store: "Amazon", url: "https://www.amazon.com", price: 99.99, was: 189.99, cat: "Kitchen", flag: "verified", note: "47% off." },
    { name: "Ninja Foodi 6-qt 2-Basket Air Fryer", store: "Target", url: "https://www.target.com", price: 99.99, was: 179.99, cat: "Kitchen", flag: "verified", note: "Two baskets, cook two foods at once." },
    { name: "Ninja 17-Piece Knife Block Set", store: "Amazon", url: "https://www.amazon.com", price: 229.99, was: 399.99, cat: "Kitchen", flag: "verified", note: "$170 off." },
    { name: "KitchenAid 5.5-qt Bowl-Lift Stand Mixer", store: "Target", url: "https://www.target.com", price: 299.99, was: 499.99, cat: "Kitchen", flag: "verified", note: "$200 off the big-batch mixer." },
    { name: "KitchenAid Artisan 5-qt Stand Mixer", store: "Amazon", url: "https://www.amazon.com", price: 349.95, was: 499.99, cat: "Kitchen", flag: "verified", note: "The classic mixer, $150 off." },
    // ---- Fashion (store-wide sales, no single price) ----
    { name: "adidas — up to 60% off sitewide", store: "adidas", url: "https://www.adidas.com", price: null, was: null, pct: 60, cat: "Fashion", flag: "sitewide", note: "Store-wide sale, sneakers from $14. No single price — the 60% is the headline cap." },
    { name: "Nike — extra 25% off select styles, code BFRIDAY", store: "Nike", url: "https://www.nike.com", price: null, was: null, pct: 25, cat: "Fashion", flag: "sitewide", note: "Extra 25% off on top of sale prices; shoes from $32." },
    { name: "Levi's — 40% off select styles + free shipping", store: "Levi's", url: "https://www.levi.com", price: null, was: null, pct: 40, cat: "Fashion", flag: "sitewide", note: "Sitewide 40% off; Amazon Levi's deals start at $9." }
  ]
};
