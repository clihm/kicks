/* ==========================================================
   KICKS — Shared product data
   Used by shop.html, product.html, index.html, cart.js
   ========================================================== */

const PRODUCTS = [
  {
    id: "kx-001",
    name: "Air Ridge 90",
    brand: "Northline",
    category: "running",
    price: 128,
    colorway: "Cloud White / Signal Orange",
    sizes: [7, 8, 9, 10, 11, 12],
    tag: "New Drop",
    sku: "NL-AR90-001",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=80"
    ],
    description: "A lightweight trainer built for pavement miles. Foam midsole tuned for a soft landing, mesh upper for airflow on long runs.",
    details: ["Engineered mesh upper", "Dual-density foam midsole", "Rubber outsole with 240° traction", "Reflective heel tab"]
  },
  {
    id: "kx-002",
    name: "Court Vantage",
    brand: "Fieldhouse",
    category: "basketball",
    price: 145,
    colorway: "Court Green / Cloud White",
    sizes: [8, 9, 10, 11, 12, 13],
    tag: "Restock",
    sku: "FH-CV-002",
    images: [
      "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=900&q=80",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=900&q=80",
      "https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=900&q=80"
    ],
    description: "High-top built for the hardwood. Locked-in ankle collar and a wide traction pattern for hard cuts.",
    details: ["Padded ankle collar", "TPU heel cage", "Herringbone traction pattern", "Full-length air unit"]
  },
  {
    id: "kx-003",
    name: "Strand Low",
    brand: "Northline",
    category: "lifestyle",
    price: 98,
    colorway: "Ink Black / Concrete Grey",
    sizes: [6, 7, 8, 9, 10, 11],
    tag: null,
    sku: "NL-SL-003",
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=900&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=80",
      "https://images.unsplash.com/photo-1608379743498-e17d33f18f7c?w=900&q=80"
    ],
    description: "A minimal low-top for every day. Soft leather panels, tonal stitching, and a cupsole that ages well.",
    details: ["Full-grain leather upper", "Cupsole construction", "Tonal stitching", "Padded collar and tongue"]
  },
  {
    id: "kx-004",
    name: "Trailmark GTX",
    brand: "Ridgeback",
    category: "outdoor",
    price: 168,
    colorway: "Moss / Signal Orange",
    sizes: [7, 8, 9, 10, 11, 12, 13],
    tag: "New Drop",
    sku: "RB-TGTX-004",
    images: [
      "https://images.unsplash.com/photo-1520256862855-398228c41684?w=900&q=80",
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=900&q=80",
      "https://images.unsplash.com/photo-1606890658317-7c1dfd2f1e6f?w=900&q=80"
    ],
    description: "Waterproof trail shoe with an aggressive lug pattern. Built for wet rock and loose scree.",
    details: ["Waterproof membrane", "5mm multidirectional lugs", "Rock plate underfoot", "Quick-pull lacing"]
  },
  {
    id: "kx-005",
    name: "Pace Runner 2",
    brand: "Fieldhouse",
    category: "running",
    price: 112,
    colorway: "Cloud White / Court Green",
    sizes: [6, 7, 8, 9, 10, 11, 12],
    tag: null,
    sku: "FH-PR2-005",
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=900&q=80",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?w=900&q=80",
      "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=900&q=80"
    ],
    description: "Daily trainer with a springy ride. Knit upper flexes with the foot from first step to last mile.",
    details: ["Knit upper", "Responsive foam midsole", "Carbon-rubber outsole", "Reflective details"]
  },
  {
    id: "kx-006",
    name: "Alley Cat",
    brand: "Ridgeback",
    category: "lifestyle",
    price: 89,
    colorway: "Signal Orange / Ink Black",
    sizes: [6, 7, 8, 9, 10, 11],
    tag: "Sale",
    sku: "RB-AC-006",
    images: [
      "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=900&q=80",
      "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=900&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900&q=80"
    ],
    description: "Skate-inspired low-top with a reinforced toe box. Vulcanized sole for board feel.",
    details: ["Reinforced toe cap", "Vulcanized rubber sole", "Canvas and suede upper", "Padded tongue"]
  },
  {
    id: "kx-007",
    name: "Highpost 88",
    brand: "Fieldhouse",
    category: "basketball",
    price: 155,
    colorway: "Ink Black / Signal Orange",
    sizes: [8, 9, 10, 11, 12, 13, 14],
    tag: null,
    sku: "FH-HP88-007",
    images: [
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=900&q=80",
      "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=900&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=900&q=80"
    ],
    description: "Retro high-top silhouette rebuilt with modern cushioning. Court-tested, street-approved.",
    details: ["Leather and mesh upper", "Encapsulated air cushioning", "Rubber cupsole", "Padded collar"]
  },
  {
    id: "kx-008",
    name: "Drift Slip-On",
    brand: "Northline",
    category: "lifestyle",
    price: 76,
    colorway: "Concrete Grey / Cloud White",
    sizes: [6, 7, 8, 9, 10, 11, 12],
    tag: "Sale",
    sku: "NL-DS-008",
    images: [
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=900&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=80",
      "https://images.unsplash.com/photo-1600718374662-0483d2b9da44?w=900&q=80"
    ],
    description: "No laces, no fuss. A stretch-knit slip-on for the days that move fast.",
    details: ["Stretch-knit upper", "Elastic gore panels", "Molded footbed", "Lightweight EVA sole"]
  }
];

const BRANDS = [...new Set(PRODUCTS.map(p => p.brand))];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function formatPrice(n) {
  return "$" + n.toFixed(2);
}

/* ==========================================================
   Demo account data — orders, addresses, wishlist
   Persisted lightly via localStorage so wishlist toggles stick
   ========================================================== */

const USER = {
  name: "Mitch Adeyemo",
  email: "mitch@kicksmail.com",
  initials: "MA"
};

const ORDERS = [
  {
    id: "KX-10482",
    date: "Aug 2, 2026",
    status: "Delivered",
    items: [
      { id: "kx-001", size: 9, qty: 1 },
      { id: "kx-006", size: 9, qty: 1 }
    ]
  },
  {
    id: "KX-10339",
    date: "Jul 14, 2026",
    status: "In Transit",
    items: [
      { id: "kx-004", size: 10, qty: 1 }
    ]
  },
  {
    id: "KX-10201",
    date: "Jun 28, 2026",
    status: "Processing",
    items: [
      { id: "kx-002", size: 11, qty: 1 },
      { id: "kx-008", size: 11, qty: 2 }
    ]
  }
];

const ADDRESSES = [
  {
    id: "addr-1",
    label: "Home",
    isDefault: true,
    name: "Mitch Adeyemo",
    line: "14 Admiralty Way, Lekki Phase 1",
    city: "Lagos, Nigeria",
    phone: "+234 801 234 5678"
  },
  {
    id: "addr-2",
    label: "School",
    isDefault: false,
    name: "Mitch Adeyemo",
    line: "Techcrush Campus, Yaba",
    city: "Lagos, Nigeria",
    phone: "+234 801 234 5678"
  }
];

const WISHLIST_KEY = "kicks_wishlist";

function getWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    return raw ? JSON.parse(raw) : ["kx-003", "kx-005", "kx-007"];
  } catch (e) {
    return [];
  }
}

function toggleWishlist(id) {
  let list = getWishlist();
  if (list.includes(id)) {
    list = list.filter(i => i !== id);
  } else {
    list.push(id);
  }
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  return list;
}

function orderStatusClass(status) {
  if (status === "In Transit") return "order-status--transit";
  if (status === "Processing") return "order-status--processing";
  return "";
}

function orderTotal(order) {
  return order.items.reduce((sum, i) => {
    const p = getProductById(i.id);
    return p ? sum + p.price * i.qty : sum;
  }, 0);
}
