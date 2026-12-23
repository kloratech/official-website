export interface NavItem {
  name: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { name: "Services", href: "/#services" },
  { name: "POS", href: "/#pos" },
  { name: "Work", href: "/#work" },
  { name: "Industries", href: "/#industries" },
  { name: "How it works", href: "/#process" },
  { name: "Questions", href: "/#faq" },
];

export type OfferingId = "website" | "software" | "dashboard" | "automation";

export interface Offering {
  id: OfferingId;
  tab: string;
  title: string;
  pitch: string;
  points: string[];
  /** Which contact-form service this maps to */
  service: string;
  /** id of a LIVE_PROJECTS entry shown as proof */
  projectId?: string;
}

export const OFFERINGS: Offering[] = [
  {
    id: "website",
    tab: "Websites and online stores",
    title: "A website that wins you customers",
    pitch: "Look credible the moment someone finds you, and make it effortless for them to call, book or buy.",
    points: [
      "Custom design that matches your brand",
      "Enquiry, booking and WhatsApp buttons that convert",
      "Online stores and product catalogues",
      "Fast, mobile-friendly and easy to update",
    ],
    service: "Website Development",
    projectId: "salon-sonali",
  },
  {
    id: "software",
    tab: "Business software",
    title: "Software that runs your shop for you",
    pitch: "Replace notebooks and spreadsheets with a system for billing, stock and daily operations.",
    points: [
      "Point of sale and billing",
      "Inventory and supplier tracking",
      "QR ordering for restaurants and cafés",
      "Sales reports you can trust",
    ],
    service: "Custom Software",
  },
  {
    id: "dashboard",
    tab: "Dashboards and reports",
    title: "See your whole business at a glance",
    pitch: "Turn scattered numbers into clear charts so you can make decisions with confidence.",
    points: [
      "Live charts and key figures",
      "Compare costs, sales and performance over time",
      "Clean views for phone and desktop",
      "Built around the numbers you actually watch",
    ],
    service: "Custom Software",
    projectId: "solar-analytics",
  },
  {
    id: "automation",
    tab: "Automation",
    title: "Automation that gives you your time back",
    pitch: "Let the repetitive work happen on its own, from order alerts to invoices and follow-ups.",
    points: [
      "Automatic WhatsApp and email notifications",
      "Orders, stock and accounts kept in sync",
      "Forms that go straight into your workflow",
      "Smart assistants for common customer questions",
    ],
    service: "Business Automation",
  },
];

export interface Industry {
  id: string;
  label: string;
  headline: string;
  build: string[];
  service: string;
  projectId?: string;
}

export const INDUSTRIES: Industry[] = [
  {
    id: "restaurants",
    label: "Restaurants & Cafés",
    headline: "Fill more tables and run service smoothly",
    build: ["A mouth-watering website with menu and reservations", "POS, stock control and QR table ordering", "Daily sales and waste reports"],
    service: "Custom Software",
  },
  {
    id: "salons",
    label: "Salons & Spas",
    headline: "Get more bookings without the phone tag",
    build: ["An elegant site with your services, team and gallery", "Online booking and WhatsApp enquiry buttons", "Reminders that reduce no-shows"],
    service: "Website Development",
    projectId: "salon-sonali",
  },
  {
    id: "jewellery",
    label: "Jewellery & Luxury",
    headline: "Show your craft the way it deserves",
    build: ["A premium, image-led brand website", "Collections, bespoke enquiry and FAQ", "Private consultations booked over WhatsApp"],
    service: "Website Development",
    projectId: "stones-and-stories",
  },
  {
    id: "retail",
    label: "Shops & Retail",
    headline: "Sell more and never lose track of stock",
    build: ["An online store or product catalogue", "Billing, barcode scanning and stock alerts", "Reports for every branch in one place"],
    service: "E-commerce",
  },
  {
    id: "energy",
    label: "Solar & Energy",
    headline: "Make your numbers easy to understand",
    build: ["Live monitoring dashboards", "Generation versus bill comparisons", "Customer-friendly reports"],
    service: "Custom Software",
    projectId: "solar-analytics",
  },
  {
    id: "hotels",
    label: "Hotels & Villas",
    headline: "Turn visitors into guests and fill more rooms",
    build: ["A stunning website with rooms, gallery and rates", "Direct booking and enquiry requests", "WhatsApp concierge for instant replies to guests", "Simple reports on enquiries and bookings"],
    service: "Website Development",
  },
  {
    id: "other",
    label: "Something else",
    headline: "If you run a business, we can help",
    build: ["A website that builds trust", "Custom tools for the way you work", "Automation for the tasks you repeat"],
    service: "Website Development",
  },
];

export const HOW_STEPS = [
  { title: "Tell us your idea", text: "A free, friendly chat about your business and goals. No jargon, no pressure." },
  { title: "See the plan and design", text: "We send a clear proposal and a design preview so you know exactly what you are getting." },
  { title: "We build and refine", text: "We build it, test it on real devices and adjust until you are happy." },
  { title: "Launch and grow", text: "We take it live, show you how to use it and stay on hand for support and improvements." },
];

export const FAQS = [
  {
    q: "How much does a website or system cost?",
    a: "It depends on what you need. A simple business website is very different from a custom system. Tell us about your project and we will send a clear, no-surprise quote, usually after a short free call.",
  },
  {
    q: "How long will it take?",
    a: "Smaller websites can often be ready in a few weeks, while larger systems take longer. We agree a timeline with you before we start, so you always know what to expect.",
  },
  {
    q: "Will it work well on mobile phones?",
    a: "Yes. Everything we build is designed mobile-first and tested on real phones, tablets and computers.",
  },
  {
    q: "Can I update the content myself?",
    a: "Yes. We can build it so you can change text, photos and prices without a developer, and we will show you how.",
  },
  {
    q: "Do you help after the website is live?",
    a: "Yes. We can look after hosting, updates and new features, so you are never left on your own.",
  },
  {
    q: "I already have a website. Can you improve it?",
    a: "Absolutely. We can redesign it, speed it up and make it better at turning visitors into customers.",
  },
];

export const CONTACT_SERVICES = [
  { value: "Website Development", label: "A website", hint: "Business site, landing page" },
  { value: "E-commerce", label: "An online store", hint: "Sell products online" },
  { value: "Custom Software", label: "Business software", hint: "POS, stock, dashboards" },
  { value: "Business Automation", label: "Automation", hint: "Save time on repeat tasks" },
  { value: "Kloratech POS", label: "Kloratech POS", hint: "A till for your shop" },
  { value: "Agriculture", label: "Agri tech", hint: "Technology for farming" },
  { value: "Not sure yet", label: "Not sure yet", hint: "Let's figure it out together" },
] as const;

export const CONTACT_BUDGET_TIERS = ["Not sure yet", "Starter project", "Growing business", "Larger system"];

export interface LiveProject {
  id: string;
  name: string;
  type: string;
  domain: string;
  url: string;
  summary: string;
  highlights: string[];
  tags: string[];
  /** Real screenshot in /public/work */
  image: string;
  /** What we delivered (factual, from the live site) */
  delivered: string[];
  /** Optional: fill in to show on the case-study page */
  challenge?: string;
  solution?: string;
  result?: string;
}

export const LIVE_PROJECTS: LiveProject[] = [
  {
    id: "solar-analytics",
    name: "Solar Analytics",
    type: "Energy dashboard",
    domain: "solaredge.anujajay.com",
    url: "https://solaredge.anujajay.com",
    summary:
      "A dark-mode solar monitoring dashboard that compares inverter generation against electricity bills, with live output gauges, billing-period totals and earnings, in one clear view.",
    highlights: ["Live output gauge", "Inverter vs bill comparison", "Billing-period and earnings totals"],
    tags: ["Web App", "Data Visualisation"],
    delivered: ["Analytics dashboard web app", "Interactive bar and line charts", "Live output gauge and daily target", "Light and dark themes"],
    image: "/work/solar-analytics.png",
  },
  {
    id: "stones-and-stories",
    name: "Stones & Stories with Oshadi",
    type: "Jewellery brand website",
    domain: "stonesandstorieswithoshadi.com",
    url: "https://stonesandstorieswithoshadi.com/",
    summary:
      "An elegant brand site for a Ceylon gemstone and jewellery house, with collections, bespoke services, FAQ and WhatsApp consultations.",
    highlights: ["Collection galleries", "Bespoke enquiry", "WhatsApp booking"],
    tags: ["Brand Website", "E-commerce Ready"],
    delivered: ["Brand website design and build", "Collection galleries", "Bespoke enquiry and FAQ", "WhatsApp consultation booking"],
    image: "/work/stones-and-stories.png",
  },
  {
    id: "salon-sonali",
    name: "Salon Sonali",
    type: "Beauty studio website",
    domain: "salon-sonali.vercel.app",
    url: "https://salon-sonali.vercel.app/services",
    summary:
      "A luxury hair and beauty studio site with a filterable services menu, team, gallery and booking calls to action.",
    highlights: ["Filterable services", "Team and gallery", "Booking calls to action"],
    tags: ["Business Website", "Booking"],
    delivered: ["Business website design and build", "Filterable services menu", "Team and gallery pages", "Booking calls to action"],
    image: "/work/salon-sonali.png",
  },
];
