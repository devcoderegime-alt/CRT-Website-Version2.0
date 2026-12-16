/**
 * Homepage content. Lists, links and copy rendered on the homepage live here.
 * Edit this file to change content without touching components.
 * Source: redesign v3 (Code_Regime_Technologies_Redesign_v3.html)
 */

export const SITE_URL = "https://www.coderegimetechnologies.com/";

/** [icon, title, description, slug] */
export const SERVICES = [
  [
    "🛒",
    "AI eCommerce Development",
    "AI-powered eCommerce websites and apps built to sell smarter.",
    "ai-ecommerce-website-development-services/"
  ],
  [
    "🧩",
    "Clone Script Development",
    "Ready-to-launch, fully customisable platforms with full source code.",
    "clone-script-development-services/"
  ],
  [
    "⛓️",
    "Blockchain Development",
    "Blockchain solutions that give you protection, without delay.",
    "blockchain-development-services/"
  ],
  [
    "📱",
    "Mobile App Development",
    "High-standard mobile apps for all platforms.",
    "mobile-app-development/"
  ],
  [
    "🍎",
    "iOS App Development",
    "Apps built for the Apple ecosystem.",
    "ios-app-development/"
  ],
  [
    "🐦",
    "Flutter Development",
    "Cross-platform apps from a single Flutter codebase.",
    "flutter-app-development/"
  ],
  [
    "🤖",
    "Android App Development",
    "Robust apps built for the Android platform.",
    "android-app-development/"
  ],
  [
    "🌐",
    "Web App Development",
    "Responsive, well-secured and robust web applications.",
    "web-app-development/"
  ],
  [
    "🏢",
    "Enterprise App Development",
    "Scalable enterprise apps for complex workflows.",
    "enterprise-app-development/"
  ]
];

/** [name, tagline, description, slug] */
export const PRODUCTS = [
  [
    "FoodRegime",
    "Food delivery platform with real-time tracking.",
    "Complete ecosystem for customers, restaurants & delivery partners.",
    "ubereats-clone/"
  ],
  [
    "CabRegime",
    "Taxi booking platform with secure payments.",
    "Real-time ride tracking and driver management system.",
    "uber-clone/"
  ],
  [
    "HandymanRegime",
    "On-demand home services platform.",
    "Book verified professionals with multi-service support.",
    "uber-for-handyman-app/"
  ],
  [
    "Fintech App",
    "Fintech app development.",
    "Digital finance apps built securely for your business.",
    "fintech-app-development/"
  ],
  [
    "Flight Booking App",
    "Flight booking app development.",
    "Search and book flights with a streamlined app experience.",
    "flight-booking-app/"
  ],
  [
    "AI Social Media Management",
    "AI social media management app.",
    "Custom AI-driven app to manage your social media.",
    "custom-ai-social-media-management-app-development/"
  ]
];

/** Icons shown beside product links in the header menu, same order as PRODUCTS. */
export const PRODUCT_ICONS = [
  "🍔",
  "🚖",
  "🛠️",
  "💳",
  "✈️",
  "📣"
];

/** [icon, name, slug] – empty slug falls back to the portfolio page. */
export const INDUSTRIES = [
  [
    "🍔",
    "Food",
    ""
  ],
  [
    "💳",
    "Fintech App Development",
    "fintech-app-development/"
  ],
  [
    "🏥",
    "Health Care",
    ""
  ],
  [
    "✈️",
    "Tourism",
    ""
  ],
  [
    "🏛️",
    "Politics",
    ""
  ],
  [
    "💄",
    "Beauty and Cosmetics",
    ""
  ],
  [
    "🚚",
    "Logistics",
    ""
  ],
  [
    "🛠️",
    "Home Services",
    ""
  ],
  [
    "🎓",
    "Education",
    ""
  ],
  [
    "👗",
    "Fashion",
    ""
  ],
  [
    "🎬",
    "Entertainment",
    ""
  ],
  [
    "🛍️",
    "E-Commerce",
    ""
  ],
  [
    "📲",
    "Super Apps",
    ""
  ]
];

/** [icon, title, description] */
export const TRUST_POINTS = [
  [
    "🎯",
    "Tailored Solutions",
    "Custom software built around your objectives."
  ],
  [
    "📈",
    "Scalable Architecture",
    "Software that scales from startup to enterprise."
  ],
  [
    "⚡",
    "Agile Development",
    "Sprint-based delivery with regular demos."
  ],
  [
    "🛟",
    "Ongoing Technical Support",
    "Maintenance under agreed SLAs."
  ]
];

/** Accent colour for each trust tab, same order as TRUST_POINTS. */
export const TRUST_COLORS = [
  "#4285F4",
  "#34A853",
  "#FBBC05",
  "#EA4335"
];

/** [title, description] */
export const PROCESS_STEPS = [
  [
    "Discovery & Requirement Analysis",
    "We understand your business goals and challenges before anything else."
  ],
  [
    "UI/UX Design & Planning",
    "Wireframes, flows and a detailed roadmap with clear milestones."
  ],
  [
    "Development & Engineering",
    "Agile sprints with regular demos and client sign-off."
  ],
  [
    "Testing & Quality Assurance",
    "A dedicated QA team rigorously tests every release."
  ],
  [
    "Deployment & Launch",
    "Smooth deployment with a security review before production."
  ],
  [
    "Maintenance & Support",
    "Bug fixes, security patches, updates and enhancements."
  ]
];

/** Tech layers keyed by name. */
export const TECH_STACK = {
  "Frontend": [
    "React",
    "Next.js",
    "Vue.js",
    "Angular",
    "Bootstrap"
  ],
  "Backend": [
    "Node.js",
    "Python",
    "Django",
    "Java",
    "Laravel",
    "CakePHP",
    "CodeIgniter"
  ],
  "Mobile": [
    "Flutter",
    "React Native",
    "Swift",
    "Kotlin",
    "Ionic"
  ],
  "Database": [
    "MySQL",
    "PostgreSQL",
    "Oracle",
    "Redis"
  ],
  "Cloud": [
    "AWS",
    "CyberPanel",
    "Square Brothers",
    "Hostinger"
  ]
};

/** Layer nodes for the tech diagram. */
export const TECH_NODES = [
  {
    "id": "fe",
    "t": "Frontend",
    "i": "🖥️",
    "c": "#4285F4"
  },
  {
    "id": "mo",
    "t": "Mobile",
    "i": "📱",
    "c": "#EA4335"
  },
  {
    "id": "be",
    "t": "Backend",
    "i": "⚙️",
    "c": "#FBBC05"
  },
  {
    "id": "db",
    "t": "Database",
    "i": "🗄️",
    "c": "#34A853"
  },
  {
    "id": "cl",
    "t": "Cloud",
    "i": "☁️",
    "c": "#4285F4"
  }
];

/** Cloud and hosting partner accents. */
export const CLOUD_COLORS = {
  "AWS": "#FF9900",
  "CyberPanel": "#34A853",
  "Square Brothers": "#EA4335",
  "Hostinger": "#673DE6"
};

/** [quote, author, company] */
export const TESTIMONIALS = [
  [
    "From initial consultation to final deployment, Code Regime exceeded every expectation. Their team built us a robust, scalable application and provided hands-on support throughout the entire process. A truly world-class partner.",
    "BLACKBEACON B.V.",
    "Project – Kemetic.app"
  ],
  [
    "Working with Code Regime was a game-changer for our business. Their professionalism, attention to detail, and ability to deliver on tight deadlines made the entire experience seamless. We’ve seen measurable growth since launch.",
    "Rishu Rajput",
    "Project – ApniRide"
  ],
  [
    "The level of technical expertise and creative thinking Code Regime brought to our project was outstanding. They transformed our vision into a polished product that our users love.",
    "Sakthivadivelan G",
    "Project – Unicare"
  ],
  [
    "Code Regime’s team is incredibly reliable and easy to collaborate with. They understood our requirements quickly, kept communication transparent, and delivered a solution that significantly improved our operational efficiency.",
    "Carlos Vargas",
    "Project – InCav"
  ],
  [
    "Exceptional quality and dedication from start to finish. Code Regime didn’t just build what we asked for — they proactively suggested improvements that made the final product far better than we originally envisioned.",
    "Brian",
    "Project – Well-check"
  ]
];

/** [question, answer] */
export const FAQS = [
  [
    "What services does CodeRegime Technologies offer?",
    "We build custom web apps, mobile apps, enterprise software, blockchain solutions, and ready-to-launch clone scripts."
  ],
  [
    "How do I start a software development project?",
    "It starts with a free discovery call. You share your business problem, audience, timeline and constraints, and within a few days you receive a written proposal covering architecture, scope, timeline, team and cost estimate."
  ],
  [
    "Do you develop custom mobile applications?",
    "Yes — native (Swift for iOS, Kotlin for Android) and cross-platform using Flutter."
  ],
  [
    "Do you provide clone script solutions?",
    "Yes. Our clone scripts come with complete source code, are fully customisable and white-labelled under your brand."
  ],
  [
    "How long does software development take?",
    "A focused MVP generally runs 8–14 weeks, a full-featured business application 4–6 months, and enterprise systems 6–12 months."
  ],
  [
    "Do you offer ongoing maintenance?",
    "Yes. Maintenance packages cover bug fixes, security patches, OS updates, performance monitoring and enhancements under agreed SLAs."
  ],
  [
    "Can I request a free demo?",
    "Yes. You can request a live demo of any flagship product before you decide anything."
  ]
];

/** [icon, title, description] */
export const VALUES = [
  [
    "🎯",
    "Our Mission",
    "Our mission is to empower the IT industry by deploying the latest and most scalable digital solutions, helping businesses across the globe achieve operational efficiency and digital transformation."
  ],
  [
    "🔭",
    "Our Vision",
    "[DRAFT – please confirm] To be a partner of choice for future-ready, scalable technology that lets businesses of any size thrive in a changing digital world."
  ],
  [
    "💎",
    "Our Unique Value Proposition",
    "We do both custom builds and ready-made clone scripts, so you can launch fast or build from scratch, and you always own the full source code."
  ]
];

/** [name, category, description, tags] */
export const PROJECTS = [
  [
    "Kemetic",
    "Education · Kemetic University",
    "Educational platform offering 100+ courses on ancient Egyptian teachings, on iOS and Android.",
    [
      "Flutter",
      "Laravel",
      "MySQL",
      "Stripe"
    ]
  ],
  [
    "ApniRide",
    "Ride-hailing · Car, Taxi & Auto",
    "Ride-hailing app with real-time tracking, transparent fares and multiple payment options.",
    [
      "Flutter",
      "Firebase",
      "Django",
      "Google Maps API"
    ]
  ],
  [
    "Uni-Mart",
    "Super App · Ride, Food & Handyman",
    "All-in-one super app combining ride-hailing, food delivery and handyman services with four dedicated apps.",
    [
      "Flutter",
      "Node.js",
      "MongoDB",
      "Socket.io"
    ]
  ],
  [
    "SocialPour",
    "AI-Powered Marketing Platform",
    "AI marketing platform for restaurants, bars, lounges, cafes and nightlife businesses.",
    [
      "AI",
      "SaaS",
      "Automation"
    ]
  ],
  [
    "Video2Course.ai",
    "AI Course Generation",
    "Platform-agnostic AI engine that turns recorded videos into structured, export-ready courses.",
    [
      "Next.js",
      "Django REST",
      "Celery & Redis",
      "AWS S3"
    ]
  ],
  [
    "Unicare",
    "Employee Management & Service Desk",
    "Mobile app for employee management, attendance tracking and service desk operations.",
    [
      "Flutter",
      ".NET"
    ]
  ],
  [
    "Neta Nation",
    "Civic Engagement",
    "Platform connecting citizens with elected officials and local businesses.",
    [
      "Flutter",
      "Firebase",
      "Node.js",
      "Google Maps API"
    ]
  ],
  [
    "Tagnool",
    "Encrypted Microblogging",
    "Privacy-first microblogging platform with end-to-end encryption and a chronological timeline.",
    [
      "Flutter",
      "Node.js",
      "MongoDB",
      "E2E Encryption"
    ]
  ],
  [
    "Guls",
    "Roadside Assistance · Qatar",
    "Roadside assistance app offering towing, tyre repair, battery charging and fuel delivery.",
    [
      "Flutter",
      "Node.js",
      "MongoDB",
      "Socket.io"
    ]
  ],
  [
    "TurboMoney",
    "Fractional Supercar Ownership",
    "Platform for co-owning supercars and earning rental yields.",
    [
      "React",
      "Django",
      "MySQL",
      "Razorpay"
    ]
  ]
];

/** Accent colours cycled across cards. */
export const ACCENTS = [
  "#4285F4",
  "#EA4335",
  "#FBBC05",
  "#34A853"
];

/** [name, reviewsUrl] */
export const REVIEW_PLATFORMS = [
  [
    "Clutch",
    "https://clutch.co/profile/code-regime-technologies"
  ],
  [
    "GoodFirms",
    "https://www.goodfirms.co/company/code-regime-technologies"
  ],
  [
    "Trustpilot",
    "https://www.trustpilot.com/review/coderegimetechnologies.com"
  ],
  [
    "MobileAppDaily",
    "https://www.mobileappdaily.com/company/code-regime-technologies"
  ],
  [
    "TechReviewer",
    "https://techreviewer.co/companies/code-regime-technologies"
  ],
  [
    "AgencySpotter",
    "https://www.agencyspotter.com/code-regime-technologies"
  ],
  [
    "SoftwareSuggest",
    "https://www.softwaresuggest.com/code-regime"
  ]
];

/** Logo file per review platform. */
export const REVIEW_LOGOS = {
  "Clutch": "/assets/reviews/clutch.svg",
  "GoodFirms": "/assets/reviews/goodfirms.svg",
  "Trustpilot": "/assets/reviews/trustpilot.svg",
  "MobileAppDaily": "/assets/reviews/mobileappdaily.svg",
  "TechReviewer": "/assets/reviews/techreviewer.svg",
  "AgencySpotter": "/assets/reviews/agencyspotter.svg",
  "SoftwareSuggest": "/assets/reviews/softwaresuggest.svg"
};
