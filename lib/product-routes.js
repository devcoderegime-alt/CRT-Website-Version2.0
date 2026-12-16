import { SITE_URL } from "@/lib/content";

/**
 * Live-site product slugs that now have a page in this app.
 * Keys are the slugs used in lib/content.js; values are internal routes.
 */
const INTERNAL_PRODUCT_ROUTES = {
  "uber-clone/": "/products/cabregime-uber-clone",
  "ubereats-clone/": "/products/foodregime-ubereats-clone",
  "uber-for-handyman-app/": "/products/handymanregime-app",
  "custom-ai-social-media-management-app-development/": "/products/ai-social-media-management",
};

const INTERNAL_SERVICE_ROUTES = {
  "ai-ecommerce-website-development-services/": "/services/ai-ecommerce-development",
};

/** Resolve a service slug to an internal route when one exists, otherwise the live site. */
export function serviceHref(slug) {
  return INTERNAL_SERVICE_ROUTES[slug] ?? SITE_URL + slug;
}

/** Resolve a product slug to an internal route when one exists, otherwise the live site. */
export function productHref(slug) {
  return INTERNAL_PRODUCT_ROUTES[slug] ?? SITE_URL + slug;
}
