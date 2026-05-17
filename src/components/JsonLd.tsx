/**
 * JsonLd — Injects all structured data schemas into the document (Server Component)
 *
 * Schemas implemented:
 *  1. Organization
 *  2. WebSite (with SearchAction)
 *  3. LocalBusiness / ProfessionalService
 *  4. Person (Founder)
 *  5. Service (× 12 services)
 *  6. FAQPage
 *  7. BreadcrumbList
 */

const BASE_URL = "https://mlarc.vercel.app";

const organization = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${BASE_URL}/#organization`,
  name: "ML Arc",
  alternateName: "ML Arc AI Agency",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/og-image.png`,
    width: 1200,
    height: 630,
  },
  description:
    "ML Arc is a premier AI Software Agency that builds intelligent automation systems — AI chatbots, voice agents, WhatsApp bots, CRM setups, and high-converting websites — for ambitious businesses worldwide.",
  foundingDate: "2024",
  founder: {
    "@type": "Person",
    "@id": `${BASE_URL}/#founder`,
    name: "Sani Varada",
    jobTitle: "Founder & AI Engineer",
    url: "https://www.linkedin.com/in/sani-varada-845869176/",
    sameAs: [
      "https://www.linkedin.com/in/sani-varada-845869176/",
      "https://x.com/mlarc_ai",
      "https://www.instagram.com/mlarc.ai/",
    ],
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "imsunnystark@gmail.com",
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.linkedin.com/in/sani-varada-845869176/",
    "https://www.instagram.com/mlarc.ai/",
    "https://www.facebook.com/MLArc",
    "https://x.com/mlarc_ai",
  ],
  areaServed: ["IN", "US", "GB", "AU"],
  knowsAbout: [
    "Artificial Intelligence",
    "Business Automation",
    "Web Development",
    "AI Chatbots",
    "Voice AI",
    "Digital Advertising",
    "CRM Systems",
  ],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  name: "ML Arc",
  url: BASE_URL,
  publisher: { "@id": `${BASE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${BASE_URL}/?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${BASE_URL}/#webpage`,
  url: BASE_URL,
  name: "ML Arc | AI Automation Agency",
  isPartOf: { "@id": `${BASE_URL}/#website` },
  about: { "@id": `${BASE_URL}/#organization` },
  description:
    "Premier AI Software Agency offering custom AI chatbots, voice agents, web development, and digital advertising. 7–14 day delivery, 90-day ROI guarantee.",
  breadcrumb: { "@id": `${BASE_URL}/#breadcrumb` },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${BASE_URL}/#breadcrumb`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: BASE_URL,
    },
  ],
};

const services = [
  { name: "Web Development", description: "Custom business websites with lead capture, mobile-first design and SEO setup. Delivered in 7–14 days.", price: "15000" },
  { name: "AI Chatbot Development", description: "GPT-4o powered chatbots trained on business data for 24/7 lead qualification and appointment booking.", price: "12000" },
  { name: "WhatsApp Chatbot", description: "24/7 WhatsApp AI assistant for FAQs, lead capture, pricing automation and booking integration.", price: "12000" },
  { name: "Voice AI Agent", description: "Sub-1-second latency AI voice agent for inbound and outbound calls with CRM transcript integration.", price: "18000" },
  { name: "Business Automation", description: "N8N and Python workflows automating business processes end-to-end from lead intake to CRM updates.", price: "15000" },
  { name: "Appointment Automation", description: "Fully automated booking system with calendar sync, WhatsApp/SMS reminders and rescheduling flows.", price: "5000" },
  { name: "Google Ads Management", description: "High-converting Google Search and Display campaigns with keyword research, ad copy and weekly reporting.", price: "12000" },
  { name: "Meta Ads Management", description: "Performance-focused Facebook and Instagram ad campaigns with ROAS optimization and retargeting funnels.", price: "12000" },
  { name: "Review Engine", description: "Automated post-service review requests via WhatsApp, SMS and Email with sentiment-based routing.", price: "5000" },
  { name: "Notion CRM Setup", description: "Complete lead management system inside Notion with deal pipeline, lead scoring and analytics dashboard.", price: "5000" },
  { name: "CMS Integration", description: "Headless CMS setup enabling no-code content editing with editor training and content workflow automation.", price: "5000" },
  { name: "Performance Optimization", description: "Data-driven ongoing optimization of ads, funnels, website speed and automations for continuous ROI growth.", price: "10000" },
];

const serviceSchemas = services.map((s, i) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${BASE_URL}/#service-${i + 1}`,
  name: s.name,
  description: s.description,
  provider: { "@id": `${BASE_URL}/#organization` },
  areaServed: ["IN", "US", "GB"],
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    price: s.price,
    availability: "https://schema.org/InStock",
  },
}));

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does ML Arc offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ML Arc offers AI chatbots, voice AI agents, WhatsApp automation, web development, Google and Meta Ads management, Notion CRM setup, appointment automation, review engines, and performance optimization.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to deliver a project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most projects are delivered in 7–14 days. Complex automation systems or custom voice AI agents may take up to 3 weeks depending on scope.",
      },
    },
    {
      "@type": "Question",
      name: "Does ML Arc offer a money-back guarantee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ML Arc offers a 90-day results guarantee. If you don't see measurable improvement in your target metric, we work for free until you do.",
      },
    },
    {
      "@type": "Question",
      name: "What is the starting price for AI chatbot development?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AI chatbot development starts at ₹12,000. WhatsApp chatbots also start at ₹12,000, and voice AI agents start at ₹18,000.",
      },
    },
    {
      "@type": "Question",
      name: "Who founded ML Arc?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ML Arc was founded by Sani Varada, a Software Engineer with a B.Tech in Computer Science and a background as a Financial Analyst and Forex Trader.",
      },
    },
    {
      "@type": "Question",
      name: "Can ML Arc build a website and automate my business in one package?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ML Arc offers Growth Pack Bundles that combine web development, AI chatbots, CRM setup, and automation into a single package with a discounted price.",
      },
    },
    {
      "@type": "Question",
      name: "Does ML Arc work with businesses outside India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ML Arc serves businesses in India, the United States, the United Kingdom, and Australia. All communication is in English.",
      },
    },
    {
      "@type": "Question",
      name: "What technology does ML Arc use for AI agents?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ML Arc uses GPT-4o for chatbots, RAG (Retrieval-Augmented Generation) architecture for knowledge bases, sub-1-second latency voice models for voice AI, and N8N and Python for workflow automation.",
      },
    },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BASE_URL}/#founder`,
  name: "Sani Varada",
  jobTitle: "Founder & AI Software Engineer",
  worksFor: { "@id": `${BASE_URL}/#organization` },
  url: "https://www.linkedin.com/in/sani-varada-845869176/",
  knowsAbout: [
    "Artificial Intelligence",
    "Software Engineering",
    "Financial Analysis",
    "Business Automation",
    "Web Development",
  ],
  sameAs: [
    "https://www.linkedin.com/in/sani-varada-845869176/",
    "https://x.com/mlarc_ai",
    "https://www.instagram.com/mlarc.ai/",
  ],
};

const allSchemas = [
  organization,
  website,
  webPage,
  breadcrumb,
  faq,
  person,
  ...serviceSchemas,
];

export default function JsonLd() {
  return (
    <>
      {allSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
