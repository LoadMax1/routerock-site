export const SITE = "https://routerockhub.com";

export const orgId = `${SITE}/#organization`;
export const appId = `${SITE}/#app`;

export type Crumb = { name: string; path: string };

export const offers = [
  {
    "@type": "Offer",
    name: "Free",
    description: "1 truck and 1 driver. No GPS.",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE}/pricing.html#free`,
  },
  {
    "@type": "Offer",
    name: "Core",
    description:
      "Per registered truck per month. $15 billed monthly or $12 per month billed annually. Unlimited users. No setup fee. No contract.",
    price: "15.00",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE}/pricing.html#core`,
    priceSpecification: [
      {
        "@type": "UnitPriceSpecification",
        name: "Billed monthly",
        price: "15.00",
        priceCurrency: "USD",
        unitText: "per registered truck per month",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
      {
        "@type": "UnitPriceSpecification",
        name: "Billed annually",
        price: "12.00",
        priceCurrency: "USD",
        unitText: "per registered truck per month",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
    ],
  },
  {
    "@type": "Offer",
    name: "Pro",
    description:
      "Per registered truck per month. $25 billed monthly or $20 per month billed annually. Pro is Coming soon and is not sold yet. It adds ticket reading (OCR) and a dispatch board, both in beta, plus driver settlements and QuickBooks-style export, which are on the roadmap.",
    price: "25.00",
    priceCurrency: "USD",
    availability: "https://schema.org/PreOrder",
    url: `${SITE}/pricing.html#pro`,
    priceSpecification: [
      {
        "@type": "UnitPriceSpecification",
        name: "Billed monthly",
        price: "25.00",
        priceCurrency: "USD",
        unitText: "per registered truck per month",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
      {
        "@type": "UnitPriceSpecification",
        name: "Billed annually",
        price: "20.00",
        priceCurrency: "USD",
        unitText: "per registered truck per month",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      },
    ],
  },
];

export function organization() {
  return {
    "@type": "Organization",
    "@id": orgId,
    name: "RouteRock",
    url: `${SITE}/`,
    email: "support@routerockhub.com",
    logo: `${SITE}/assets/brand/main-final.jpg`,
    sameAs: [
      "https://www.linkedin.com/company/routerock/",
      "https://www.crunchbase.com/organization/routerock",
    ],
    description:
      "RouteRock is construction hauling software for dump-truck fleets in all 50 states. RouteRock is in early access.",
    areaServed: { "@type": "Country", name: "United States" },
  };
}

export function software() {
  return {
    "@type": "SoftwareApplication",
    "@id": appId,
    name: "RouteRock",
    applicationCategory: "BusinessApplication",
    operatingSystem: "iOS, Android",
    url: `${SITE}/`,
    offers,
    description:
      "A dump truck ticketing app and trucking time clock for construction hauling, in early access. Drivers clock in and photograph tickets. Location is shared only while clocked in. An offline queue holds clock events and GPS points. Ticket photos are not queued offline.",
    featureList: [
      "Driver time tracking",
      "Digital load tickets",
      "Submitted tickets and ticket history",
      "Missing-ticket alerts",
      "GPS while clocked in",
      "Offline queue for clock events and GPS points",
      "Company visibility",
      "Company portal for trucks and sub-haulers",
    ],
    screenshot: [
      `${SITE}/assets/screens/01-clock-in-780.webp`,
      `${SITE}/assets/screens/02-clocked-in-780.webp`,
      `${SITE}/assets/screens/03-ticket-upload-780.webp`,
      `${SITE}/assets/screens/04-submitted-tickets-780.webp`,
      `${SITE}/assets/screens/05-offline-queue-780.webp`,
      `${SITE}/assets/screens/06-missing-ticket-alert-780.webp`,
    ],
    provider: { "@id": orgId },
  };
}

export function breadcrumbs(crumbs: Crumb[], path: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE}${path}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE}${crumb.path === "/" ? "/" : crumb.path}`,
    })),
  };
}

export function faqPage(items: { q: string; a: string }[], path: string) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE}${path}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      },
    })),
  };
}

export function serviceNode(name: string, description: string, path: string) {
  return {
    "@type": "Service",
    "@id": `${SITE}${path}#service`,
    name,
    serviceType: name,
    description,
    url: `${SITE}${path}`,
    areaServed: { "@type": "Country", name: "United States" },
    provider: { "@id": orgId },
  };
}

export const productLinks = [
  { href: "/features.html", label: "All features" },
  { href: "/time-clock.html", label: "Time clock" },
  { href: "/digital-load-tickets.html", label: "Digital load tickets" },
  { href: "/driver-app.html", label: "Driver app" },
  { href: "/dispatch.html", label: "Dispatch" },
  { href: "/invoicing.html", label: "Invoicing" },
  { href: "/ocr-ticket-reading.html", label: "OCR ticket reading" },
  { href: "/how-it-works.html", label: "How it works" },
];

export const companyLinks = [
  { href: "/about.html", label: "About" },
  { href: "/articles/", label: "Articles" },
  { href: "/gallery.html", label: "Gallery" },
  { href: "/faq.html", label: "FAQ" },
  { href: "/founding-fleet.html", label: "Founding fleet" },
];

export const sitemap = [
  { loc: "/", priority: "1.0" },
  { loc: "/features.html", priority: "0.8" },
  { loc: "/time-clock.html", priority: "0.7" },
  { loc: "/digital-load-tickets.html", priority: "0.7" },
  { loc: "/driver-app.html", priority: "0.7" },
  { loc: "/dispatch.html", priority: "0.7" },
  { loc: "/invoicing.html", priority: "0.7" },
  { loc: "/ocr-ticket-reading.html", priority: "0.7" },
  { loc: "/how-it-works.html", priority: "0.8" },
  { loc: "/construction-hauling-software.html", priority: "0.9" },
  { loc: "/pricing.html", priority: "0.8" },
  { loc: "/founding-fleet.html", priority: "0.6" },
  { loc: "/about.html", priority: "0.6" },
  { loc: "/faq.html", priority: "0.7" },
  { loc: "/contact.html", priority: "0.6" },
  { loc: "/gallery.html", priority: "0.4" },
  { loc: "/photo-credits.html", priority: "0.2" },
  { loc: "/charlotte-nc.html", priority: "0.5" },
  { loc: "/articles/", priority: "0.7" },
  { loc: "/articles/how-to-stop-losing-dump-truck-tickets.html", priority: "0.6" },
  { loc: "/articles/paper-tickets-vs-digital-ticketing.html", priority: "0.6" },
  { loc: "/articles/how-to-settle-driver-hour-disputes.html", priority: "0.6" },
  { loc: "/articles/tickets-when-the-job-site-has-no-signal.html", priority: "0.6" },
  { loc: "/support.html", priority: "0.5" },
  { loc: "/privacy.html", priority: "0.4" },
  { loc: "/terms.html", priority: "0.4" },
  { loc: "/delete-account.html", priority: "0.4" },
  { loc: "/llms.txt", priority: "0.2" },
];
