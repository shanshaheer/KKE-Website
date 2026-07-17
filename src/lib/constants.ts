import logoImg from "../assets/KKE-LOGO.png";

export { logoImg };

export const COMPANY = {
  name: "K.K.E & Sons",
  legalName: "K.K.E And Son Banana Merchants",
  tagline: "Banana Merchant",
  since: 1969,
  years: 57,
  phone: "",
  email: "info@kkeandsons.com",
  whatsapp: "919876543210",
  address: "Near A.U.W.M Market, Maradu, Ernakulam, Kerala",
  addressLine2: "Agricultural Urban Wholesale Market · Nettoor P.O., Kochi",
  hours: "Mon – Sat: 4:30 AM – 3:30 PM",
  city: "Kochi",
  state: "Kerala",
  mapEmbed:
    "https://maps.google.com/maps?q=AUWM%20Maradu%20Nettoor%20Ernakulam&t=&z=15&ie=UTF8&iwloc=&output=embed",
  justdial:
    "https://www.justdial.com/Ernakulam/K-K-E-And-Son-Banana-Merchants-NEAR-A-U-W-M-MARKET-Maradu/0484PX484-X484-250315061214-H8M5_BZDET",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Businesses", href: "#businesses" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Global", href: "#global" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { label: "Years of Experience", value: 57, suffix: "" },
  { label: "Products Delivered", value: 50000, suffix: "+" },
  { label: "Happy Clients", value: 1200, suffix: "+" },
  { label: "Business Partners", value: 180, suffix: "+" },
  { label: "Regions Served", value: 15, suffix: "+" },
] as const;

export const WHY_CHOOSE = [
  {
    title: "Premium Quality",
    description: "Strict grading and inspection at every stage of the supply chain.",
    icon: "Award",
  },
  {
    title: "Trusted Supplier",
    description: "Five decades of partnerships built on consistency and integrity.",
    icon: "ShieldCheck",
  },
  {
    title: "Fresh Products",
    description: "Market-fresh bananas from Kerala’s premier wholesale hub.",
    icon: "Leaf",
  },
  {
    title: "Hygienic Manufacturing",
    description: "Clean, controlled production for premium banana chips.",
    icon: "Sparkles",
  },
  {
    title: "Competitive Pricing",
    description: "Fair wholesale rates without compromising on quality.",
    icon: "BadgeIndianRupee",
  },
  {
    title: "Timely Delivery",
    description: "Reliable logistics for Kochi markets and beyond.",
    icon: "Truck",
  },
  {
    title: "Export Ready",
    description: "Packaging and handling aligned with modern trade standards.",
    icon: "Globe2",
  },
  {
    title: "Customer Satisfaction",
    description: "Transparent communication and responsive wholesale service.",
    icon: "HeartHandshake",
  },
  {
    title: "Reliable Partnership",
    description: "Stable supply from the heart of Kerala’s banana trade.",
    icon: "Handshake",
  },
] as const;

export const MERCHANT_FEATURES = [
  "Fresh bananas",
  "Bulk & wholesale supply",
  "Nendran & trade varieties",
  "AUWM Maradu presence",
  "Domestic distribution",
  "Quality inspection",
  "Careful packaging",
  "Logistics support",
] as const;

export const CHIPS_FEATURES = [
  "Traditional banana chips",
  "Premium quality",
  "Hygienic production",
  "Fresh ingredients",
  "Retail supply",
  "Wholesale orders",
  "Custom packaging",
  "Export-ready products",
] as const;

export const VARIETIES = [
  {
    id: "green",
    title: "Green Bananas",
    subtitle: "Unripe · Wholesale grade",
    description:
      "Firm green bunches preferred for cooking varieties, ripening control, and bulk wholesale trade.",
    image: "/images/green-hanging.jpg",
  },
  {
    id: "ripe",
    title: "Ripe Yellow",
    subtitle: "Table fruit · Fresh market",
    description:
      "Golden ripe bananas graded for retail shelves, fruit traders, and everyday fresh consumption.",
    image: "/images/bananas-bowl.jpg",
  },
  {
    id: "chips",
    title: "Banana Chips",
    subtitle: "Crisp · Kerala style",
    description:
      "Golden seasoned banana chips — hygienically prepared for retail packs and wholesale orders.",
    image: "/images/chips-south-indian.jpg",
  },
] as const;

export const GALLERY = [
  {
    src: "/images/chips-south-indian.jpg",
    alt: "Premium South Indian banana chips in a ceramic bowl",
    category: "Chips",
    featured: true,
  },
  {
    src: "/images/chips-masala.jpg",
    alt: "Thin seasoned banana chips on a warm backdrop",
    category: "Chips",
  },
  {
    src: "/images/chips-bowl.jpg",
    alt: "Crispy ribbon-cut banana chips served gourmet style",
    category: "Chips",
  },
  {
    src: "/images/green-hanging.jpg",
    alt: "Fresh green bananas hanging on the plant",
    category: "Green",
    featured: true,
  },
  {
    src: "/images/green-tree.jpg",
    alt: "Green banana bunch with blossom on the tree",
    category: "Green",
  },
  {
    src: "/images/bananas-bowl.jpg",
    alt: "Ripe yellow bananas styled in a ceramic bowl",
    category: "Ripe",
    featured: true,
  },
  {
    src: "/images/ripe-editorial.jpg",
    alt: "Close-up of premium ripe banana peels",
    category: "Ripe",
  },
  {
    src: "/images/ripe-bananas-1.jpg",
    alt: "Abundance of ripe yellow banana bunches",
    category: "Ripe",
  },
  {
    src: "/images/bananas-hand.jpg",
    alt: "Wholesale yellow bananas packed in crates",
    category: "Wholesale",
  },
  {
    src: "/images/pexels-bananas-2.jpg",
    alt: "Market-fresh yellow banana bunches",
    category: "Ripe",
  },
  {
    src: "/images/pexels-bananas-1.jpg",
    alt: "Studio shot of ripe yellow bananas",
    category: "Ripe",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Rajesh Menon",
    role: "Wholesale Buyer · Kochi",
    quote:
      "For years we’ve relied on K.K.E & Sons at the Maradu market. Fresh stock, honest grading, and a partnership you can count on.",
  },
  {
    name: "Priya Nair",
    role: "Retail Chain Buyer",
    quote:
      "Their banana chips stand out — crisp, fresh, and packaged to the standards our customers expect.",
  },
  {
    name: "Anwar Hussain",
    role: "Distributor · Kerala",
    quote:
      "57 years in this trade shows. Consistent supply from AUWM Maradu and service that still feels personal.",
  },
] as const;

export const VALUES = [
  {
    title: "Quality Commitment",
    text: "Every bunch is graded with the care of a family business that has traded bananas for generations.",
  },
  {
    title: "Customer-First",
    text: "We build lasting relationships through transparency, fair dealing, and reliable wholesale service.",
  },
  {
    title: "Sustainable Sourcing",
    text: "We work with growers and market networks that respect Kerala’s agricultural heritage.",
  },
  {
    title: "Reliable Supply Chain",
    text: "From farm gate to AUWM Maradu and onward — stock that moves when your business needs it.",
  },
] as const;
