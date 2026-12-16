import CabRegimeUberClone from "@/components/products/cabregime-uber-clone/ProductPage";
import FoodRegimeUberEatsClone from "@/components/products/foodregime-ubereats-clone/ProductPage";
import AiSocialMediaManagementPage from "@/components/products/ai-social-media-management/ProductPage";
import HandymanRegimeAppPage from "@/components/products/handymanregime-app/ProductPage";

/**
 * Product pages served at /products/<slug>.
 * To add a product: create its page component, then register it here.
 */
export const PRODUCT_PAGES = {
  "cabregime-uber-clone": {
    title: "CabRegime – Uber Clone Script | White Label Taxi App & Source Code",
    description:
      "CabRegime is a white-label Uber clone: rider, driver and admin apps with ride booking, fare estimates, payments and live tracking.",
    Component: CabRegimeUberClone,
    legacyScript: "/legacy/cabregime-uber-clone.js",
    legacyStyles: "/legacy/cabregime-uber-clone.css",
  },
  "foodregime-ubereats-clone": {
    title: "UberEats Clone App – Launch Your Food Delivery Script in Days | Code Regime",
    description:
      "FoodRegime is a white-label UberEats clone: customer, restaurant and driver apps with ordering, live delivery tracking and payments.",
    Component: FoodRegimeUberEatsClone,
    legacyScript: "/legacy/foodregime-ubereats-clone.js",
    legacyStyles: "/legacy/foodregime-ubereats-clone.css",
  },
  "ai-social-media-management": {
    title: "AI Social Media Management App Development | Code Regime",
    description: "AI social media management app development by Code Regime Technologies: scheduling, analytics and AI-generated content in one platform.",
    Component: AiSocialMediaManagementPage,
    legacyScript: "/legacy/ai-social-media-management.js",
    legacyStyles: "/legacy/ai-social-media-management.css",
  },
  "handymanregime-app": {
    title: "Handyman App Development | HandymanRegime On-Demand Service Platform",
    description: "HandymanRegime: an on-demand handyman booking app with customer, provider and admin panels.",
    Component: HandymanRegimeAppPage,
    legacyScript: "/legacy/handymanregime-app.js",
    legacyStyles: "/legacy/handymanregime-app.css",
  },
};
