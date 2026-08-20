import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Find Something Worth Keeping.",
    description: "Thoughtful finds for home, work, family and everyday life.",
    ctaText: "Shop the Collection",
    ctaLink: "/shop",
    secondaryCtaText: "See What's New",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const heroCollage = {
  label: "The MoriahBeth Edit",
  headline: ["Find Something", "Worth Keeping."],
  description: "Thoughtful finds for home, work, family and everyday life.",
  primaryCta: { text: "Shop the Collection", href: "/shop" },
  secondaryCta: { text: "See What's New", href: "/new-arrivals" },
  mainImage: "/hero/hero-1.jpg",
  floatingImages: [
    { src: "/hero/hero-float-1.jpg", alt: "Lifestyle detail", shape: "portrait" as const },
    { src: "/hero/hero-float-2.jpg", alt: "Product vignette", shape: "square" as const },
    { src: "/hero/hero-float-3.jpg", alt: "Home atmosphere", shape: "organic" as const },
  ],
};

export const exploreCategories = [
  { label: "Home", slug: "home-kitchen", image: "/categories/home-kitchen.jpg", size: "large" as const },
  { label: "Technology", slug: "electronics", image: "/categories/electronics.jpg", size: "small" as const },
  { label: "Kitchen", slug: "home-kitchen", image: "/banners/kitchen-mood.jpg", size: "portrait" as const },
  { label: "Beauty", slug: "beauty", image: "/categories/beauty.jpg", size: "small" as const },
  { label: "Workspace", slug: "office-supplies", image: "/categories/office-supplies.jpg", size: "wide" as const },
  { label: "Family", slug: "baby-products", image: "/categories/baby-products.jpg", size: "small" as const },
  { label: "Outdoor", slug: "sports-outdoors", image: "/categories/sports-outdoors.jpg", size: "large" as const },
  { label: "Travel", slug: "travel", image: "/categories/travel.jpg", size: "portrait" as const },
  { label: "Pets", slug: "pet-supplies", image: "/categories/pet-supplies.jpg", size: "small" as const },
  { label: "Wellness", slug: "health-wellness", image: "/categories/health-wellness.jpg", size: "wide" as const },
];

export const everydayEssentials = [
  {
    title: "For Your Home",
    description: "Soft textures and useful pieces that settle into daily life.",
    image: "/banners/essential-home.jpg",
    href: "/categories/home-kitchen",
  },
  {
    title: "For Your Workspace",
    description: "Calm desks, clearer cables, and tools that stay out of the way.",
    image: "/banners/essential-workspace.jpg",
    href: "/categories/office-supplies",
  },
  {
    title: "For Your Family",
    description: "Playful, practical finds for the people you share space with.",
    image: "/banners/essential-family.jpg",
    href: "/categories/baby-products",
  },
  {
    title: "For Your Weekend",
    description: "Outdoor-ready gear and travel pieces for slower days.",
    image: "/banners/essential-weekend.jpg",
    href: "/categories/sports-outdoors",
  },
  {
    title: "For Your Routine",
    description: "Small rituals for rest, care, and feeling more intentional.",
    image: "/banners/essential-routine.jpg",
    href: "/categories/health-wellness",
  },
];

export const curatedCollections = [
  {
    title: "Slow Mornings",
    description: "Kitchen and wellness picks for unhurried starts.",
    image: "/banners/collection-mornings.jpg",
    href: "/shop?search=morning",
    layout: "tall" as const,
  },
  {
    title: "Fresh Spaces",
    description: "Home textiles and storage that reset a room.",
    image: "/banners/collection-spaces.jpg",
    href: "/categories/home-kitchen",
    layout: "wide" as const,
  },
  {
    title: "Better Workdays",
    description: "Desk tools and lighting for focused hours.",
    image: "/banners/collection-workdays.jpg",
    href: "/categories/office-supplies",
    layout: "square" as const,
  },
  {
    title: "Weekend Mode",
    description: "Outdoor and travel essentials for getting out.",
    image: "/banners/collection-weekend.jpg",
    href: "/categories/travel",
    layout: "tall" as const,
  },
  {
    title: "Little Upgrades",
    description: "Small finds that quietly improve the everyday.",
    image: "/banners/collection-upgrades.jpg",
    href: "/shop",
    layout: "wide" as const,
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Thoughtful Shipping",
    description: "Free shipping on orders over $75. Delivered in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment information is protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Customer Support",
    description: "Reach us through the contact form — we typically respond within one business day.",
  },
  {
    id: "5",
    icon: "star",
    title: "Curated Quality",
    description: "Every product is selected for usefulness, design, and everyday reliability.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "linen-pillow-duo",
  "insulated-day-tumbler",
  "air-fryer",
  "dog-bed",
  "cedar-diffuser-set",
  "collapsible-cooler-tote",
] as const;

export const homepageBestsellerSlugs = [
  "cast-iron-skillet",
  "silk-sleep-mask",
  "bath-towel-set",
  "yoga-mat",
  "modular-desk-tray",
  "bamboo-cutting-boards",
  "dog-bed",
  "insulated-day-tumbler",
] as const;

export const homepageFeaturedSlugs = [
  "arc-softglow-lamp",
  "cast-iron-skillet",
  "linen-pillow-duo",
  "watercolor-studio-kit",
  "modular-desk-tray",
] as const;

export const homepageNewArrivalSlugs = [
  "cast-iron-skillet",
  "modular-desk-tray",
  "softshell-packing-cubes",
  "arc-softglow-lamp",
  "pet-travel-bottle",
  "clay-face-ritual",
  "watercolor-studio-kit",
  "under-sink-bin-set",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Don't Miss These.",
  description: "A few good finds at prices worth grabbing.",
  buttonText: "Shop Deals",
  buttonLink: "/shop?sale=true",
  image: "/banners/featured.jpg",
};

export const aboutSection = {
  title: "A Little More Intentional.",
  description:
    "MoriahBeth brings together practical, thoughtful and unexpected products for the things people use, enjoy and rely on every day.",
  checklist: [
    "A broad marketplace across home, tech, family and more",
    "Editorial curation without the noise",
    "Products chosen for usefulness and lasting design",
    "A calm shopping experience from browse to checkout",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "The MoriahBeth Edit",
  description: "A rotating selection of useful, beautiful and unexpected finds.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home-kitchen" },
  { label: "Wellness", slug: "health-wellness" },
  { label: "Workspace", slug: "office-supplies" },
  { label: "Outdoors", slug: "sports-outdoors" },
];

export const newsletter = {
  title: "Stay in the Loop.",
  description: "New finds, fresh arrivals and occasional deals, without the noise.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
