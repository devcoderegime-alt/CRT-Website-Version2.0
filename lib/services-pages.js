import MobileAppDevelopmentPage from "@/components/pages/services/MobileAppDevelopmentPage";
import BlockchainAppDevelopmentPage from "@/components/pages/services/BlockchainAppDevelopmentPage";
import IosAppDevelopmentPage from "@/components/pages/services/IosAppDevelopmentPage";
import AndroidAppDevelopmentPage from "@/components/pages/services/AndroidAppDevelopmentPage";
import EnterpriseAppDevelopmentPage from "@/components/pages/services/EnterpriseAppDevelopmentPage";
import WebAppDevelopmentPage from "@/components/pages/services/WebAppDevelopmentPage";
import FlutterAppDevelopmentPage from "@/components/pages/services/FlutterAppDevelopmentPage";
import CustomSoftwareDevelopmentPage from "@/components/pages/services/CustomSoftwareDevelopmentPage";
import ErpSoftwareDevelopmentPage from "@/components/pages/services/ErpSoftwareDevelopmentPage";
import DigitalMarketingServicesPage from "@/components/pages/services/DigitalMarketingServicesPage";
import AiEcommerceDevelopmentPage from "@/components/pages/services/AiEcommerceDevelopmentPage";
import FlightBookingSoftwarePage from "@/components/pages/services/FlightBookingSoftwarePage";
import EcommerceWebsiteDevelopmentPage from "@/components/pages/services/EcommerceWebsiteDevelopmentPage";
import CloneScriptDevelopmentPage from "@/components/pages/services/CloneScriptDevelopmentPage";
import FintechAppDevelopmentPage from "@/components/pages/services/FintechAppDevelopmentPage";

/**
 * Service pages served at /services/<slug>. To add one: create its component, register it here,
 * then add it to the Services menu in lib/navigation.js.
 */
export const SERVICE_PAGES = {
  "ai-ecommerce-development": {
    title: "AI eCommerce Website Development Services | Code Regime",
    description: "AI-powered eCommerce website development by Code Regime Technologies: smarter product discovery, personalised shopping and automated operations.",
    Component: AiEcommerceDevelopmentPage,
    legacyScript: "/legacy/ai-ecommerce-development.js",
    legacyStyles: "/legacy/ai-ecommerce-development.css",
  },
  "flight-booking-software": {
    title: '#1 Flight Booking Software Solutions | Code Regime Tech | Code Regime',
    description: "#1 Flight Booking Software Solutions | Code Regime Tech by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: FlightBookingSoftwarePage,
    legacyScript: "/legacy/flight-booking-software.js",
    legacyStyles: "/legacy/flight-booking-software.css",
  },
  "ecommerce-website-development": {
    title: 'AI eCommerce Website Development Services | Code Regime | Code Regime',
    description: "AI eCommerce Website Development Services | Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: EcommerceWebsiteDevelopmentPage,
    legacyScript: "/legacy/ecommerce-website-development.js",
    legacyStyles: "/legacy/ecommerce-website-development.css",
  },
  "clone-script-development": {
    title: 'Clone Script Development Services | Code Regime Technologies | Code Regime',
    description: "Clone Script Development Services | Code Regime Technologies by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: CloneScriptDevelopmentPage,
    legacyScript: "/legacy/clone-script-development.js",
    legacyStyles: "/legacy/clone-script-development.css",
  },
  "fintech-app-development": {
    title: 'Fintech App Development Company — PCI DSS & RBI Compliant | Code Regime',
    description: "Fintech App Development Company — PCI DSS & RBI Compliant by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: FintechAppDevelopmentPage,
    legacyScript: "/legacy/fintech-app-development.js",
    legacyStyles: "/legacy/fintech-app-development.css",
  },
  "mobile-app-development": {
    title: "Top Mobile App Development Company in India - Code Regime | Code Regime",
    description: "Top Mobile App Development Company in India - Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: MobileAppDevelopmentPage,
    legacyScript: "/legacy/mobile-app-development.js",
    legacyStyles: "/legacy/mobile-app-development.css",
  },
  "blockchain-app-development": {
    title: "#1 Blockchain App Development Company - Code Regime | Code Regime",
    description: "#1 Blockchain App Development Company - Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: BlockchainAppDevelopmentPage,
    legacyScript: "/legacy/blockchain-app-development.js",
    legacyStyles: "/legacy/blockchain-app-development.css",
  },
  "ios-app-development": {
    title: "iOS App Development Company | Expert Team - Code Regime | Code Regime",
    description: "iOS App Development Company | Expert Team - Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: IosAppDevelopmentPage,
    legacyScript: "/legacy/ios-app-development.js",
    legacyStyles: "/legacy/ios-app-development.css",
  },
  "android-app-development": {
    title: "Advanced Android App Development Company – Code Regime | Code Regime",
    description: "Advanced Android App Development Company – Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: AndroidAppDevelopmentPage,
    legacyScript: "/legacy/android-app-development.js",
    legacyStyles: "/legacy/android-app-development.css",
  },
  "enterprise-app-development": {
    title: "Smart Enterprise App Development Platform - Code Regime | Code Regime",
    description: "Smart Enterprise App Development Platform - Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: EnterpriseAppDevelopmentPage,
    legacyScript: "/legacy/enterprise-app-development.js",
    legacyStyles: "/legacy/enterprise-app-development.css",
  },
  "web-app-development": {
    title: "Premium Web App Development Company - Code Regime | Code Regime",
    description: "Premium Web App Development Company - Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: WebAppDevelopmentPage,
    legacyScript: "/legacy/web-app-development.js",
    legacyStyles: "/legacy/web-app-development.css",
  },
  "flutter-app-development": {
    title: "Leading Flutter App Development Company - Code Regime | Code Regime",
    description: "Leading Flutter App Development Company - Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: FlutterAppDevelopmentPage,
    legacyScript: "/legacy/flutter-app-development.js",
    legacyStyles: "/legacy/flutter-app-development.css",
  },
  "custom-software-development": {
    title: "Custom Software Development Company & AI Software Development Services | Code Regime | Code Regime",
    description: "Custom Software Development Company & AI Software Development Services | Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: CustomSoftwareDevelopmentPage,
    legacyScript: "/legacy/custom-software-development.js",
    legacyStyles: "/legacy/custom-software-development.css",
  },
  "erp-software-development": {
    title: "Custom ERP Software Development Services | ERP Software Development Company | Code Regime | Code Regime",
    description: "Custom ERP Software Development Services | ERP Software Development Company | Code Regime by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: ErpSoftwareDevelopmentPage,
    legacyScript: "/legacy/erp-software-development.js",
    legacyStyles: "/legacy/erp-software-development.css",
  },
  "digital-marketing-services": {
    title: "360° Digital Marketing Services | SEO | PPC | AEO | GEO | SMM | Code Regime",
    description: "360° Digital Marketing Services | SEO | PPC | AEO | GEO | SMM by Code Regime Technologies: scalable, secure software delivered by experienced engineers.",
    Component: DigitalMarketingServicesPage,
    legacyScript: "/legacy/digital-marketing-services.js",
    legacyStyles: "/legacy/digital-marketing-services.css",
  },
};
