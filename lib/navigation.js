/**
 * Site navigation. The shared header (components/layout/SiteHeader.jsx) renders this list on every page.
 * Edit here to change menus; no page needs to change.
 */
import { ACCENTS, PRODUCTS, PRODUCT_ICONS, SERVICES, SITE_URL } from "@/lib/content";
import { productHref, serviceHref } from "@/lib/product-routes";

export const SITE_LOGOS = {
  dark: "/assets/extracted/home-80f10172a554.png",
  light: "/assets/extracted/home-15162496f13f.png",
};

/** Call-to-action button in the header. */
export const HEADER_CTA = { label: "Demo Request →", href: "/contact-us" };

// Service pages that exist in this app. They appear first, then the remaining live services.
const INTERNAL_SERVICE_MENU = [
  { icon: "🛒", title: "AI eCommerce Development", text: "AI-powered eCommerce websites and apps built to sell smarter.", href: "/services/ai-ecommerce-development" },
  { icon: "✈️", title: "Flight Booking Software", text: "Booking platforms for airlines, agencies and travel brands.", href: "/services/flight-booking-software" },
  { icon: "🏬", title: "eCommerce Website Development", text: "Fast, secure online stores that convert visitors into buyers.", href: "/services/ecommerce-website-development" },
  { icon: "🧩", title: "Clone Script Development", text: "Ready-to-launch platforms with full customisable source code.", href: "/services/clone-script-development" },
  { icon: "⛓️", title: "Blockchain App Development", text: "Secure blockchain platforms, wallets and decentralised applications.", href: "/services/blockchain-app-development" },
  { icon: "📱", title: "Mobile App Development", text: "Native and cross-platform mobile apps for Android and iOS.", href: "/services/mobile-app-development" },
  { icon: "🍏", title: "iOS App Development", text: "Apps built for the Apple ecosystem: iPhone, iPad and Apple Watch.", href: "/services/ios-app-development" },
  { icon: "🤖", title: "Android App Development", text: "Robust apps built for the Android platform.", href: "/services/android-app-development" },
  { icon: "🏢", title: "Enterprise App Development", text: "Scalable enterprise apps for complex workflows.", href: "/services/enterprise-app-development" },
  { icon: "🌐", title: "Web App Development", text: "Responsive, well-secured and robust web applications.", href: "/services/web-app-development" },
  { icon: "🦋", title: "Flutter App Development", text: "Cross-platform apps from a single Flutter codebase.", href: "/services/flutter-app-development" },
  { icon: "🧱", title: "Custom Software Development", text: "Tailor-made software built around your business processes.", href: "/services/custom-software-development" },
  { icon: "🏭", title: "ERP Software Development", text: "Integrated enterprise resource planning for finance, operations and HR.", href: "/services/erp-software-development" },
  { icon: "📣", title: "Digital Marketing Services", text: "Search, social and performance marketing that grows your online revenue.", href: "/services/digital-marketing-services" },
  { icon: "💳", title: "Fintech App Development", text: "Secure payments, wallets and lending apps for financial services.", href: "/services/fintech-app-development" },
];
const internalTitles = new Set(INTERNAL_SERVICE_MENU.map((s) => s.title));
const serviceItems = [
  ...INTERNAL_SERVICE_MENU.map((s, i) => ({ ...s, color: ACCENTS[i % 4] })),
  ...SERVICES.filter(([, title]) => !internalTitles.has(title)).map(([icon, title, text, slug], i) => ({
    icon, title, text, href: serviceHref(slug), color: ACCENTS[(i + INTERNAL_SERVICE_MENU.length) % 4],
  })),
];

const productItems = PRODUCTS.map(([name, , text, slug], i) => ({
  icon: PRODUCT_ICONS[i],
  title: name,
  text,
  href: productHref(slug),
  color: ACCENTS[i % 4],
}));

/** Top-level menu. `menu` makes the item open a submenu popup. */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Services",
    href: "/#services",
    menu: { id: "ddS", title: "Our Services", viewAll: "/#services", items: serviceItems },
  },
  {
    label: "Products",
    href: "/#products",
    menu: { id: "ddP", title: "Our Products", viewAll: "/#products", items: productItems },
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];
