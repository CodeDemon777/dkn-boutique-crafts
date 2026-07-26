import { useState, useEffect } from "react";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number | null;
  category: string;
  occasion: string[];
  color: string[];
  material: string[];
  collection: string;
  isNew: boolean;
  isBestSeller: boolean;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  description: string;
  features: string[];
  options: {
    colors?: string[];
    sizes?: string[];
  };
  badge: string | null;
}

export interface Category {
  id: string;
  name: string;
  tag: string;
  image: string;
}

export interface Collection {
  id: string;
  name: string;
  hue: string;
  description: string;
}

export interface Coupon {
  code: string;
  type: "percent" | "fixed";
  value: number;
  minSpend: number;
  maxDiscount?: number;
  isActive: boolean;
  usageCount: number;
  expiryDate: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  personalization?: string;
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  isDefault: boolean;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  selectedColor?: string;
  selectedSize?: string;
  personalization?: string;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  giftWrap: boolean;
  giftWrapFee: number;
  giftMessage?: string;
  deliveryDate?: string;
  couponCode?: string;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  status: "Placed" | "Crafting" | "Dispatched" | "Out for Delivery" | "Delivered";
  trackingNumber: string;
  shippingAddress: Address;
  paymentMethod: string;
  customerName: string;
  customerEmail: string;
}

export interface CustomOrder {
  id: string;
  title: string;
  date: string;
  status: "Inquiry Received" | "In Crafting" | "Ready to Ship" | "Completed";
  estimatedPrice: number;
  ribbonColor: string;
  notes: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  isLoggedIn: boolean;
}

// Initial Sample Data
const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Blush Rose Satin Ribbon Bouquet",
    price: 1899,
    originalPrice: 2299,
    category: "Bridal Bouquets",
    occasion: ["Wedding", "Anniversary", "Valentine"],
    color: ["Blush", "Ivory"],
    material: ["Satin Ribbon", "Silk"],
    collection: "Wedding Grace",
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 14,
    rating: 4.9,
    reviewsCount: 38,
    images: [
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Handcrafted 18-rose satin bouquet with blush pink petals, organza wrap, and pearl accents. Designed to stay vibrant forever as a cherished keepsake.",
    features: [
      "100% Handmade with premium satin ribbon",
      "Includes personalized calligraphy card",
      "Never fades or wilts",
      "Comes in a signature boutique gift box",
    ],
    options: {
      colors: ["Blush", "Ivory", "Rose Gold"],
      sizes: ["Standard (12 Roses)", "Deluxe (18 Roses)", "Grand (24 Roses)"],
    },
    badge: "Best Seller",
  },
  {
    id: "prod-2",
    name: "Peach Organza & Pearl Hair Band",
    price: 549,
    originalPrice: 699,
    category: "Hair Accessories",
    occasion: ["Birthday", "Wedding", "Baby Shower"],
    color: ["Peach", "Gold"],
    material: ["Velvet", "Satin Ribbon"],
    collection: "Artisanal Keepsakes",
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 3, // Low stock alert trigger
    rating: 4.8,
    reviewsCount: 19,
    images: [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Delicate handcrafted hairband adorned with folded peach organza blooms and freshwater faux pearls. Comfortable fit for all-day celebrations.",
    features: ["Padded flexible headband", "Anti-snag ribbon backing", "Lightweight & elegant"],
    options: {
      colors: ["Peach", "Ivory", "Lavender"],
      sizes: ["One Size"],
    },
    badge: "New Arrival",
  },
  {
    id: "prod-3",
    name: "Ivory & Gold Regal Bridal Posy",
    price: 3499,
    originalPrice: 3999,
    category: "Bridal Bouquets",
    occasion: ["Wedding", "Anniversary"],
    color: ["Ivory", "Gold"],
    material: ["Satin Ribbon", "Silk", "Resin"],
    collection: "Wedding Grace",
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 8,
    rating: 5.0,
    reviewsCount: 42,
    images: [
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Luxurious bridal bouquet crafted with metallic gold ribbon leaves, ivory satin roses, and crystal stem brooches. The ultimate luxury bride accessory.",
    features: [
      "Hand-rolled gold lace accents",
      "Crystal stem handles with velvet grip",
      "Custom name ribbon tag included",
    ],
    options: {
      colors: ["Ivory & Gold", "Pure White", "Champagne Gold"],
      sizes: ["Standard", "Grand Bridal"],
    },
    badge: "Limited Edition",
  },
  {
    id: "prod-4",
    name: "Cocoa Bloom Gourmet Chocolate Bouquet",
    price: 1299,
    originalPrice: 1499,
    category: "Chocolate Bouquets",
    occasion: ["Birthday", "Anniversary", "Valentine", "Diwali"],
    color: ["Cocoa", "Gold", "Red"],
    material: ["Chocolate", "Satin Ribbon", "Cardstock"],
    collection: "Celebration Delights",
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 2, // Low stock trigger
    rating: 4.9,
    reviewsCount: 65,
    images: [
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "16 premium Ferrero Rocher & artisan dark chocolates hand-wrapped inside satin ribbon flowers. Complete with golden butterflies.",
    features: [
      "Fresh gourmet chocolates with 6-month shelf life",
      "Reusable ribbon bouquet holder",
      "Temperature-controlled insulated packaging",
    ],
    options: {
      colors: ["Royal Gold", "Velvet Red", "Midnight Black"],
      sizes: ["12 Chocolates", "16 Chocolates", "24 Chocolates"],
    },
    badge: "Trending",
  },
  {
    id: "prod-5",
    name: "Lavender Dreams Handmade Gift Hamper",
    price: 2499,
    originalPrice: 2899,
    category: "Gift Hampers",
    occasion: ["Birthday", "Baby Shower", "Anniversary"],
    color: ["Lavender", "Ivory"],
    material: ["Velvet", "Resin", "Cardstock"],
    collection: "Eternal Floral",
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 12,
    rating: 4.7,
    reviewsCount: 14,
    images: [
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Curated gift box featuring a handmade floral resin coaster, custom ribbon keychain, lavender scented candle, and handwritten wax-sealed greeting card.",
    features: [
      "Personalized resin initial keychain",
      "Hand-poured soy candle",
      "Custom velvet keepsake box",
    ],
    options: {
      colors: ["Lavender", "Sage Green", "Dusty Pink"],
      sizes: ["Standard Gift Box"],
    },
    badge: "New Arrival",
  },
  {
    id: "prod-6",
    name: "Pressed Botanical Resin Keychain & Bookmark",
    price: 449,
    originalPrice: 599,
    category: "Resin & Keychains",
    occasion: ["Birthday", "Baby Shower", "Diwali"],
    color: ["Gold", "Sage", "Blush"],
    material: ["Resin", "Dried Floral"],
    collection: "Artisanal Keepsakes",
    isNew: false,
    isBestSeller: false,
    inStock: true,
    stockCount: 25,
    rating: 4.6,
    reviewsCount: 22,
    images: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Crystal clear epoxy resin bookmark with real gold foil flakes and pressed baby breath blossoms. Matching alphabet keychain included.",
    features: [
      "Real preserved dried flowers",
      "Tarnish-free gold hardware",
      "Personalized letter initial",
    ],
    options: {
      colors: ["Gold & Blush", "Gold & Blue", "Emerald & Sage"],
      sizes: ["Single Keychain", "Set with Bookmark"],
    },
    badge: "Popular",
  },
  {
    id: "prod-7",
    name: "Golden Elegance Satin Hair Bow Clip",
    price: 399,
    originalPrice: 499,
    category: "Hair Accessories",
    occasion: ["Birthday", "Wedding", "Valentine"],
    color: ["Gold", "Ivory"],
    material: ["Satin Ribbon"],
    collection: "Artisanal Keepsakes",
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stockCount: 18,
    rating: 4.9,
    reviewsCount: 31,
    images: [
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Long tail double layer satin hair bow with strong alligator clip. Perfect for half-up hairstyles and celebratory attire.",
    features: [
      "Premium French satin fabric",
      "Holds thick & fine hair securely",
      "Crease-free design",
    ],
    options: {
      colors: ["Gold", "Wine Red", "Emerald", "Blush Pink"],
      sizes: ["Medium", "Large Statement"],
    },
    badge: "Best Seller",
  },
  {
    id: "prod-8",
    name: "Custom Calligraphy 3D Pop-Up Greeting Card",
    price: 299,
    originalPrice: null,
    category: "Greeting Cards",
    occasion: ["Wedding", "Birthday", "Anniversary", "Valentine"],
    color: ["Blush", "Ivory", "Gold"],
    material: ["Cardstock", "Satin Ribbon"],
    collection: "Artisanal Keepsakes",
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stockCount: 40,
    rating: 4.8,
    reviewsCount: 11,
    images: [
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Intricately laser-cut card with 3D satin ribbon flower pop-up inside and hand-gilded calligraphy lettering on 300 GSM textured cardstock.",
    features: [
      "Handmade wax seal envelope included",
      "Free custom printed inner message",
      "Archival quality paper",
    ],
    options: {
      colors: ["Blush Pink", "Sage Green", "Deep Navy"],
      sizes: ["5x7 inches"],
    },
    badge: "Handcrafted",
  },
];

const INITIAL_COUPONS: Coupon[] = [
  {
    code: "BLOOM10",
    type: "percent",
    value: 10,
    minSpend: 500,
    maxDiscount: 500,
    isActive: true,
    usageCount: 142,
    expiryDate: "2026-12-31",
  },
  {
    code: "BOUTIQUE200",
    type: "fixed",
    value: 200,
    minSpend: 1500,
    isActive: true,
    usageCount: 89,
    expiryDate: "2026-10-15",
  },
  {
    code: "WELCOME15",
    type: "percent",
    value: 15,
    minSpend: 1000,
    maxDiscount: 750,
    isActive: true,
    usageCount: 230,
    expiryDate: "2026-12-31",
  },
];

const INITIAL_ADDRESSES: Address[] = [
  {
    id: "addr-1",
    name: "Ananya Roy",
    street: "Flat 402, Lotus Garden Apartments, MG Road",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560001",
    phone: "+91 98765 43210",
    isDefault: true,
  },
  {
    id: "addr-2",
    name: "Ananya Roy (Office)",
    street: "Tech Tower 3, 5th Floor, Outer Ring Road",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560103",
    phone: "+91 98765 43210",
    isDefault: false,
  },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-9482",
    date: "2026-07-24",
    items: [
      {
        productId: "prod-1",
        name: "Blush Rose Satin Ribbon Bouquet",
        price: 1899,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
        selectedColor: "Blush",
        selectedSize: "Deluxe (18 Roses)",
        personalization: "Happy 25th Birthday Ananya!",
      },
    ],
    subtotal: 1899,
    giftWrap: true,
    giftWrapFee: 99,
    giftMessage: "With love from mom and dad!",
    deliveryDate: "2026-07-28",
    couponCode: "BLOOM10",
    discount: 189.9,
    shipping: 0,
    tax: 90,
    total: 1898.1,
    status: "Crafting",
    trackingNumber: "BB-TRK-8829102",
    shippingAddress: INITIAL_ADDRESSES[0],
    paymentMethod: "UPI (Google Pay)",
    customerName: "Ananya Roy",
    customerEmail: "ananya@example.com",
  },
  {
    id: "ORD-8921",
    date: "2026-07-15",
    items: [
      {
        productId: "prod-4",
        name: "Cocoa Bloom Gourmet Chocolate Bouquet",
        price: 1299,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
        selectedColor: "Royal Gold",
      },
      {
        productId: "prod-7",
        name: "Golden Elegance Satin Hair Bow Clip",
        price: 399,
        quantity: 1,
        image:
          "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80",
        selectedColor: "Gold",
      },
    ],
    subtotal: 1698,
    giftWrap: false,
    giftWrapFee: 0,
    discount: 200,
    couponCode: "BOUTIQUE200",
    shipping: 50,
    tax: 75,
    total: 1623,
    status: "Delivered",
    trackingNumber: "BB-TRK-7712034",
    shippingAddress: INITIAL_ADDRESSES[0],
    paymentMethod: "Credit Card",
    customerName: "Ananya Roy",
    customerEmail: "ananya@example.com",
  },
];

const INITIAL_CUSTOM_ORDERS: CustomOrder[] = [
  {
    id: "CUST-104",
    title: "Satin Ribbon Bridal Posy & Matching Boutonnières (Set of 4)",
    date: "2026-07-20",
    status: "In Crafting",
    estimatedPrice: 4800,
    ribbonColor: "Champagne Gold & Dusty Rose",
    notes:
      "Bride requested 20 champagne roses for bride bouquet + 3 groom boutonnieres with pearl pins.",
  },
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    productId: "prod-1",
    author: "Rhea Sharma",
    rating: 5,
    date: "2026-07-18",
    title: "Breathtaking quality!",
    comment:
      "The ribbon flowers look even better in person than in pictures! Packaging was extremely secure and elegant.",
    verified: true,
  },
  {
    id: "rev-2",
    productId: "prod-1",
    author: "Pooja V.",
    rating: 5,
    date: "2026-07-10",
    title: "Best wedding keepsake ever",
    comment:
      "I kept my bridal bouquet in my living room glass cabinet and it looks brand new. Everyone asks where I got it!",
    verified: true,
  },
];

class StoreManager {
  private products: Product[];
  private coupons: Coupon[];
  private cart: CartItem[];
  private addresses: Address[];
  private orders: Order[];
  private customOrders: CustomOrder[];
  private wishlist: string[]; // product IDs
  private reviews: Review[];
  private user: User;
  private listeners: Set<() => void> = new Set();

  constructor() {
    if (typeof window !== "undefined") {
      const p = localStorage.getItem("bb_products");
      this.products = p ? JSON.parse(p) : INITIAL_PRODUCTS;

      const c = localStorage.getItem("bb_coupons");
      this.coupons = c ? JSON.parse(c) : INITIAL_COUPONS;

      const cart = localStorage.getItem("bb_cart");
      this.cart = cart ? JSON.parse(cart) : [];

      const addrs = localStorage.getItem("bb_addresses");
      this.addresses = addrs ? JSON.parse(addrs) : INITIAL_ADDRESSES;

      const ords = localStorage.getItem("bb_orders");
      this.orders = ords ? JSON.parse(ords) : INITIAL_ORDERS;

      const cust = localStorage.getItem("bb_custom_orders");
      this.customOrders = cust ? JSON.parse(cust) : INITIAL_CUSTOM_ORDERS;

      const w = localStorage.getItem("bb_wishlist");
      this.wishlist = w ? JSON.parse(w) : ["prod-1", "prod-3"];

      const r = localStorage.getItem("bb_reviews");
      this.reviews = r ? JSON.parse(r) : INITIAL_REVIEWS;

      const u = localStorage.getItem("bb_user");
      this.user = u
        ? JSON.parse(u)
        : { id: "u-guest", name: "Guest User", email: "", role: "customer", isLoggedIn: false };
    } else {
      this.products = INITIAL_PRODUCTS;
      this.coupons = INITIAL_COUPONS;
      this.cart = [];
      this.addresses = INITIAL_ADDRESSES;
      this.orders = INITIAL_ORDERS;
      this.customOrders = INITIAL_CUSTOM_ORDERS;
      this.wishlist = ["prod-1", "prod-3"];
      this.reviews = INITIAL_REVIEWS;
      this.user = {
        id: "u-guest",
        name: "Guest User",
        email: "",
        role: "customer",
        isLoggedIn: false,
      };
    }
  }

  private save() {
    if (typeof window === "undefined") return;
    localStorage.setItem("bb_products", JSON.stringify(this.products));
    localStorage.setItem("bb_coupons", JSON.stringify(this.coupons));
    localStorage.setItem("bb_cart", JSON.stringify(this.cart));
    localStorage.setItem("bb_addresses", JSON.stringify(this.addresses));
    localStorage.setItem("bb_orders", JSON.stringify(this.orders));
    localStorage.setItem("bb_custom_orders", JSON.stringify(this.customOrders));
    localStorage.setItem("bb_wishlist", JSON.stringify(this.wishlist));
    localStorage.setItem("bb_reviews", JSON.stringify(this.reviews));
    localStorage.setItem("bb_user", JSON.stringify(this.user));
    this.notify();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((l) => l());
  }

  // Getters
  public getProducts() {
    return this.products;
  }
  public getProduct(id: string) {
    return this.products.find((p) => p.id === id);
  }
  public getCoupons() {
    return this.coupons;
  }
  public getCart() {
    return this.cart;
  }
  public getAddresses() {
    return this.addresses;
  }
  public getOrders() {
    return this.orders;
  }
  public getCustomOrders() {
    return this.customOrders;
  }
  public getWishlist() {
    return this.wishlist;
  }
  public getReviews(productId?: string) {
    return productId ? this.reviews.filter((r) => r.productId === productId) : this.reviews;
  }
  public getUser() {
    return this.user;
  }

  // User Auth
  public setUserRole(role: "customer" | "admin") {
    this.user = { ...this.user, role };
    this.save();
  }

  public loginUser(email: string, name: string) {
    const role: "customer" | "admin" = email.toLowerCase().includes("admin") ? "admin" : "customer";
    this.user = { id: "u-" + Date.now(), name, email, role, isLoggedIn: true };
    this.save();
  }

  public logoutUser() {
    this.user = {
      id: "u-guest",
      name: "Guest User",
      email: "",
      role: "customer",
      isLoggedIn: false,
    };
    this.save();
  }

  // Product CRUD
  public addProduct(product: Omit<Product, "id">) {
    const newProd: Product = { ...product, id: "prod-" + Date.now() };
    this.products.unshift(newProd);
    this.save();
  }

  public updateProduct(id: string, updates: Partial<Product>) {
    this.products = this.products.map((p) => (p.id === id ? { ...p, ...updates } : p));
    this.save();
  }

  public restockProduct(id: string, addedStock: number) {
    this.products = this.products.map((p) => {
      if (p.id === id) {
        const newCount = p.stockCount + addedStock;
        return { ...p, stockCount: newCount, inStock: newCount > 0 };
      }
      return p;
    });
    this.save();
  }

  public deleteProduct(id: string) {
    this.products = this.products.filter((p) => p.id !== id);
    this.save();
  }

  // Cart
  public addToCart(item: Omit<CartItem, "id">) {
    const existingIndex = this.cart.findIndex(
      (c) =>
        c.product.id === item.product.id &&
        c.selectedColor === item.selectedColor &&
        c.selectedSize === item.selectedSize &&
        c.personalization === item.personalization,
    );

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += item.quantity;
    } else {
      this.cart.push({ ...item, id: "cart-" + Date.now() + Math.random() });
    }
    this.save();
  }

  public updateCartQuantity(cartItemId: string, quantity: number) {
    if (quantity <= 0) {
      this.cart = this.cart.filter((c) => c.id !== cartItemId);
    } else {
      this.cart = this.cart.map((c) => (c.id === cartItemId ? { ...c, quantity } : c));
    }
    this.save();
  }

  public clearCart() {
    this.cart = [];
    this.save();
  }

  // Wishlist
  public toggleWishlist(productId: string) {
    if (this.wishlist.includes(productId)) {
      this.wishlist = this.wishlist.filter((id) => id !== productId);
    } else {
      this.wishlist.push(productId);
    }
    this.save();
  }

  // Address CRUD
  public addAddress(address: Omit<Address, "id">) {
    const newAddr = { ...address, id: "addr-" + Date.now() };
    if (newAddr.isDefault) {
      this.addresses = this.addresses.map((a) => ({ ...a, isDefault: false }));
    }
    this.addresses.push(newAddr);
    this.save();
  }

  public deleteAddress(id: string) {
    this.addresses = this.addresses.filter((a) => a.id !== id);
    this.save();
  }

  public setDefaultAddress(id: string) {
    this.addresses = this.addresses.map((a) => ({ ...a, isDefault: a.id === id }));
    this.save();
  }

  // Orders
  public createOrder(orderData: Omit<Order, "id" | "date" | "trackingNumber">) {
    const newOrder: Order = {
      ...orderData,
      id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toISOString().split("T")[0],
      trackingNumber: "BB-TRK-" + Math.floor(1000000 + Math.random() * 9000000),
    };

    // Update stock levels
    newOrder.items.forEach((item) => {
      const prod = this.getProduct(item.productId);
      if (prod) {
        const newStock = Math.max(0, prod.stockCount - item.quantity);
        this.updateProduct(prod.id, { stockCount: newStock, inStock: newStock > 0 });
      }
    });

    this.orders.unshift(newOrder);
    this.clearCart();
    this.save();
    return newOrder;
  }

  public updateOrderStatus(orderId: string, status: Order["status"]) {
    this.orders = this.orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    this.save();
  }

  // Coupons
  public addCoupon(coupon: Coupon) {
    this.coupons.unshift(coupon);
    this.save();
  }

  public toggleCouponActive(code: string) {
    this.coupons = this.coupons.map((c) => (c.code === code ? { ...c, isActive: !c.isActive } : c));
    this.save();
  }

  // Reviews
  public addReview(review: Omit<Review, "id" | "date">) {
    const newRev: Review = {
      ...review,
      id: "rev-" + Date.now(),
      date: new Date().toISOString().split("T")[0],
    };
    this.reviews.unshift(newRev);

    // recalculate rating for product
    const prodReviews = this.reviews.filter((r) => r.productId === review.productId);
    const avgRating = Number(
      (prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length).toFixed(1),
    );
    this.updateProduct(review.productId, { rating: avgRating, reviewsCount: prodReviews.length });

    this.save();
  }
}

export const store = new StoreManager();

export function useStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return store.subscribe(() => setTick((t) => t + 1));
  }, []);

  return {
    products: store.getProducts(),
    coupons: store.getCoupons(),
    cart: store.getCart(),
    addresses: store.getAddresses(),
    orders: store.getOrders(),
    customOrders: store.getCustomOrders(),
    wishlist: store.getWishlist(),
    reviews: store.getReviews(),
    user: store.getUser(),
    store,
  };
}
