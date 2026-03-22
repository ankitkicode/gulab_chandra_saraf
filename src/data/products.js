export const products = [
  { 
    id: 1, 
    name: "Royal Kundan Bridal Choker", 
    category: "Necklaces", 
    price: "₹ 1,50,000", 
    img: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800",
    description: "An exquisite Kundan choker handcrafted for the modern Indian bride. Features uncut diamonds meticulously set in 22k gold with emerald drops that grace the collarbone with divine elegance.",
    purity: "22K Hallmark Gold",
    weight: "45.5 grams",
    inStock: true
  },
  { 
    id: 2, 
    name: "Diamond Teardrop Earrings", 
    category: "Earrings", 
    price: "₹ 85,000", 
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    description: "Elegant diamond drop earrings perfect for evening galas. Certified natural diamonds with excellent cut, creating a waterfall of light with every movement.",
    purity: "18K Gold, VVS Diamonds",
    weight: "12.3 grams",
    inStock: true
  },
  { 
    id: 3, 
    name: "Antiquity Temple Bangle", 
    category: "Bangles", 
    price: "₹ 1,20,000", 
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800",
    description: "Traditional temple design handmade bangle featuring intricate goddess motifs. A timeless piece of South Indian heritage wrapped in pure gold.",
    purity: "22K Hallmark Gold",
    weight: "32.0 grams",
    inStock: true
  },
  { 
    id: 4, 
    name: "Ruby Engraved Cocktail Ring", 
    category: "Rings", 
    price: "₹ 45,000", 
    img: "https://i.pinimg.com/videos/thumbnails/originals/9d/eb/90/9deb90882b7fe69b0f04f9dd8c332d34.0000000.jpg",
    description: "A statement unheated ruby ring surrounded by a halo of brilliant-cut diamonds. The perfect bold cocktail ring to elevate your special occasions.",
    purity: "18K Gold",
    weight: "8.5 grams",
    inStock: true
  },
  { 
    id: 5, 
    name: "Polki Pearl Masterpiece", 
    category: "Sets", 
    price: "₹ 2,10,000", 
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU-cUtKPZW536zxajaTSOpVW9LhMhl6lImXA&s",
    description: "A majestic Polki set featuring flawless South Sea pearls string. Includes a matching pair of heavy jhumkas for the ultimate bridal aura.",
    purity: "22K Hallmark Gold",
    weight: "85.2 grams",
    inStock: false
  },
  { 
    id: 6, 
    name: "Zambian Emerald Studs", 
    category: "Earrings", 
    price: "₹ 35,000", 
    img: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&q=80&w=800",
    description: "Minimalist Zambian emerald studs encircled by a micro-pave diamond halo. Subtle yet blindingly luxurious.",
    purity: "18K Gold, VVS Diamonds",
    weight: "5.1 grams",
    inStock: true
  },
  { 
    id: 7, 
    name: "Maharani Long Haar", 
    category: "Necklaces", 
    price: "₹ 3,45,000", 
    img: "https://i0.wp.com/rajwadijewellers.com/wp-content/uploads/2023/08/G221.jpg?fit=1200%2C1200&ssl=1",
    description: "A cascading pure gold raani haar with uncut diamonds and ruby embellishments. A monumental piece representing ultimate royalty.",
    purity: "22K Hallmark Gold",
    weight: "112.4 grams",
    inStock: true
  },
  { 
    id: 8, 
    name: "Classic Diamond Solitaire", 
    category: "Rings", 
    price: "₹ 1,75,000", 
    img: "https://cdn.shopify.com/s/files/1/0758/7794/1485/files/dd6c0a0f-3836-4bd6-b8bd-83cace1f14db.jpg?v=1771447766",
    description: "A breathtaking 1.5 Carat Solitaire Engagement Ring. Set in a classic 6-prong platinum mounting for maximum light reflection and security.",
    purity: "Platinum, VVS1 D-Color",
    weight: "4.2 grams",
    inStock: true
  }
];

export const getCategories = () => {
    return ["All", ...new Set(products.map(p => p.category))];
};
