export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  drawerSummary: string;
  idealFor: string[];
  deliverables: string[];
  typicalFormat: string;
}

export interface ApproachStage {
  index: string;
  phase: string;
  title: string;
  duration: string;
  description: string;
  outcome: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  brand: {
    name: "Zee Sales Consultancy",
    shortName: "Zee",
    tagline: "Business & Coaching Services",
    founder: "Mehmet Hasan Akdogan",
    founderRole: "Principal Consultant & Coach",
    // Set to e.g. "/images/founder.jpg" once Mehmet Hasan provides a real photograph
    founderPhotoUrl: "",
    heroImageUrl: "/images/hero-editorial.jpg",
    siteUrl: "https://zeesalesconsultancy.co.uk", // Update when custom domain is registered
  },
  contact: {
    phoneDisplay: "07863 566 294",
    phoneHref: "tel:+447863566294",
    whatsappNumber: "447863566294",
    whatsappMessage:
      "Hello Mehmet, I would like to arrange an initial conversation regarding Zee Sales Consultancy services.",
    email: "hasanakdogan76@gmail.com",
    emailHref: "mailto:hasanakdogan76@gmail.com",
    addressLine1: "46a Furtherwick Road",
    addressLine2: "Canvey Island, Essex",
    postcode: "SS8 7AE",
    fullAddress: "46a Furtherwick Road, Canvey Island, Essex SS8 7AE",
    coordinates: {
      lat: 51.5226,
      lng: 0.5928,
    },
    coverage: "Essex, London & UK-wide",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=46a+Furtherwick+Road,+Canvey+Island,+Essex+SS8+7AE",
  },
  form: {
    // Add your free Web3Forms access key from https://web3forms.com once ready.
    // While empty, the form validates cleanly and offers a pre-filled email fallback.
    web3FormsAccessKey: "",
    endpoint: "https://api.web3forms.com/submit",
  },
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Approach", href: "#approach" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  heroScopes: [
    { label: "Advisory", value: "Sales Strategy & Process" },
    { label: "Delivery", value: "Hands-On Sales Support" },
    { label: "Development", value: "Business & Personal Coaching" },
  ],
  services: [
    {
      id: "sales-consultancy",
      index: "01",
      title: "Sales Consultancy & Strategy",
      shortTitle: "Sales Consultancy",
      tagline: "Clear commercial structure before spending more on activity.",
      shortDescription:
        "Review your current sales process, sharpen how you qualify opportunities, and put a repeatable commercial structure in place that fits your team and market.",
      drawerSummary:
        "Designed for UK business owners and directors who want sharper visibility over their sales pipeline, cleaner conversations with prospective clients, and practical commercial decisions based on reality rather than guesswork.",
      idealFor: [
        "Growing SMEs looking to formalise a sales process",
        "Founders stepping back from handling every enquiry alone",
        "Teams experiencing inconsistent conversion rates or stalled quotes",
      ],
      deliverables: [
        "Diagnostic review of your sales funnel, messaging, and follow-up cadence",
        "Clear qualification criteria and proposal structure",
        "Practical pricing, objection-handling, and negotiation frameworks",
        "Written commercial action plan with realistic 90-day milestones",
      ],
      typicalFormat: "Project diagnostic or monthly advisory retainer (in-person or online)",
    },
    {
      id: "sales-support",
      index: "02",
      title: "Sales Support & Business Development",
      shortTitle: "Sales Support",
      tagline: "Steady, credible outreach and structured follow-through.",
      shortDescription:
        "Hands-on commercial support to strengthen business development, follow up enquiries properly, prepare proposals, and turn warm interest into active client relationships.",
      drawerSummary:
        "Many small and medium organisations have strong products or services yet lose momentum between an initial enquiry and a confirmed agreement. This service brings calm, disciplined sales support directly alongside your business.",
      idealFor: [
        "Businesses needing dependable day-to-day sales and pipeline support",
        "Service firms seeking better follow-up discipline on incoming enquiries",
        "Directors expanding across Essex, London, or wider UK regions",
      ],
      deliverables: [
        "Structured prospect outreach planning and call preparation",
        "Follow-up management so enquiries and proposals do not drift",
        "Support on discovery calls, client presentations, and commercial reviews",
        "Simple weekly pipeline notes with clear next actions",
      ],
      typicalFormat: "Flexible part-time support days or targeted campaign blocks",
    },
    {
      id: "business-coaching",
      index: "03",
      title: "Business & Executive Coaching",
      shortTitle: "Business Coaching",
      tagline: "Focused space to think clearly, prioritise, and act decisively.",
      shortDescription:
        "Structured one-to-one coaching for business owners, directors, and managers navigating growth, accountability, operational pressure, and commercial priorities.",
      drawerSummary:
        "Running a business often leaves little room to step back and evaluate what truly moves performance forward. Coaching sessions focus on honest reflection, sharper decision-making, and measurable progress between meetings.",
      idealFor: [
        "Business owners balancing delivery with commercial growth",
        "Managing directors and newly promoted team leaders",
        "Entrepreneurs wanting steady accountability without generic theory",
      ],
      deliverables: [
        "Confidential one-to-one coaching sessions (fortnightly or monthly)",
        "Goal clarification, priority mapping, and time focus reviews",
        "Support preparing for difficult commercial or team conversations",
        "Concise session summaries and agreed accountability commitments",
      ],
      typicalFormat: "One-to-one programme, 60–90 minutes per session (Essex, London, or remote)",
    },
    {
      id: "personal-consultancy",
      index: "04",
      title: "Personal & Leadership Consultancy",
      shortTitle: "Personal Consultancy",
      tagline: "Confidence, communication, and composure in high-stakes moments.",
      shortDescription:
        "Tailored personal consultancy covering communication, confidence in client-facing roles, negotiation composure, career direction, and sustainable working habits.",
      drawerSummary:
        "Commercial performance is closely linked to personal clarity. This bespoke advisory service supports individuals who want to communicate with greater authority, navigate professional transitions, or build resilience under responsibility.",
      idealFor: [
        "Professionals stepping into senior client-facing or leadership roles",
        "Individuals seeking structured personal guidance and clarity",
        "Founders looking to maintain composure and balance through change",
      ],
      deliverables: [
        "Private, confidential consultation tailored around your objectives",
        "Practical communication, presentation, and stakeholder dialogue prep",
        "Decision frameworks for career, business, or personal transitions",
        "Ongoing reflective check-ins paced to your schedule",
      ],
      typicalFormat: "Individual sessions arranged privately in person or online",
    },
  ] satisfies ServiceItem[],
  approachStages: [
    {
      index: "01",
      phase: "Initial Review",
      title: "Commercial Discovery",
      duration: "Weeks 1–2",
      description:
        "An honest, confidential conversation to understand your business, current sales or leadership challenges, existing enquiry flow, and what a practical outcome looks like.",
      outcome: "Clear diagnosis & shared priorities",
    },
    {
      index: "02",
      phase: "Structure",
      title: "Tailored Action Plan",
      duration: "Weeks 3–4",
      description:
        "No copied slide decks or bloated binders. We agree on a straightforward plan covering process adjustments, messaging, sales priorities, or coaching milestones.",
      outcome: "Focused 90-day roadmap",
    },
    {
      index: "03",
      phase: "Execution",
      title: "Hands-On Support & Coaching",
      duration: "Weeks 5–10",
      description:
        "Working directly alongside you through structured coaching sessions, active sales support, call preparation, and steady follow-through on live opportunities.",
      outcome: "Consistent commercial rhythm",
    },
    {
      index: "04",
      phase: "Embed",
      title: "Sustainable Habits & Review",
      duration: "Weeks 11–12+",
      description:
        "Review what worked, refine the process around real feedback, and leave you and your team with clear habits you can maintain independently — or continue together as you scale.",
      outcome: "Lasting clarity & capability",
    },
  ] satisfies ApproachStage[],
  principles: [
    {
      index: "01",
      title: "Direct Partnership",
      description:
        "You work directly with Mehmet Hasan Akdogan from the initial call onwards — never passed down to junior account managers.",
    },
    {
      index: "02",
      title: "Plain Commercial Language",
      description:
        "Clear advice grounded in everyday business reality, without corporate jargon, theatrical workshops, or hollow slogans.",
    },
    {
      index: "03",
      title: "Tailored to Your Scale",
      description:
        "Whether you are an individual professional or a growing UK SME, support is paced around your resources and schedule.",
    },
    {
      index: "04",
      title: "Strict Confidentiality",
      description:
        "Every sales pipeline review, leadership discussion, and personal consultation is handled with complete discretion.",
    },
  ] satisfies PrincipleItem[],
  faqs: [
    {
      id: "first-conversation",
      question: "What happens during the initial conversation?",
      answer:
        "It is a straightforward, no-obligation 20–30 minute call or meeting. We talk through what you are currently working on, where sales or leadership feels stuck, and whether Zee Sales Consultancy is the right fit to help.",
    },
    {
      id: "consultancy-vs-coaching",
      question: "How do I know whether I need sales consultancy, sales support, or coaching?",
      answer:
        "You do not need to decide beforehand. Many clients combine elements — for example, tightening their sales process while receiving regular one-to-one coaching. During our first chat we will recommend the simplest structure for your situation.",
    },
    {
      id: "location-coverage",
      question: "Do you only work with businesses in Canvey Island and Essex?",
      answer:
        "Our office is in Canvey Island, Essex, and we regularly meet clients across Essex and Greater London. We also work effectively with business owners and professionals across the UK via video consultation.",
    },
    {
      id: "engagement-length",
      question: "Am I tied into a long-term contract?",
      answer:
        "No. Some clients engage us for a focused short-term review or a handful of coaching sessions, while others prefer ongoing monthly support. Scope, timing, and fees are always agreed clearly before any work begins.",
    },
    {
      id: "personal-consultancy-fit",
      question: "Who is personal consultancy suited for?",
      answer:
        "Individuals, founders, and professionals seeking confidential guidance around communication, confidence, client relationships, leadership transitions, or balancing personal direction with demanding work.",
    },
    {
      id: "confidentiality",
      question: "How is my enquiry and business information handled?",
      answer:
        "All enquiries are treated confidentially in line with UK GDPR principles. Details submitted through this website are used solely to respond to your enquiry and are never sold or shared with third parties.",
    },
  ] satisfies FaqItem[],
  preferredChannels: ["Phone Call", "WhatsApp", "Email"] as const,
  preferredTimes: ["Morning (09:00–12:00)", "Afternoon (12:00–17:00)", "Evening (After 17:00)"] as const,
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const message = customMessage ?? siteConfig.contact.whatsappMessage;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
