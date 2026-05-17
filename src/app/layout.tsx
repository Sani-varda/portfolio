import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

const BASE_URL = "https://mlarc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "ML Arc | AI Automation Agency — Websites, AI Agents & Growth Systems",
    template: "%s | ML Arc",
  },
  description:
    "ML Arc is a premier AI Software Agency. We build custom websites, AI chatbots, voice AI agents, WhatsApp automation, and performance ad campaigns that replace manual work with 24/7 intelligent execution. Delivered in 7–14 days.",
  keywords: [
    "AI automation agency", "AI chatbot development", "voice AI agent",
    "WhatsApp automation", "web development India", "AI software agency",
    "N8N automation", "Google Ads management", "Meta Ads agency",
    "Notion CRM setup", "appointment automation", "RAG chatbot",
    "GPT-4o chatbot", "ML Arc", "Sani Varada", "AI agency India",
  ],
  authors: [{ name: "Sani Varada", url: "https://www.linkedin.com/in/sani-varada-845869176/" }],
  creator: "Sani Varada",
  publisher: "ML Arc",
  alternates: { canonical: BASE_URL },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "ML Arc",
    title: "ML Arc | AI Automation Agency — Websites, AI Agents & Growth Systems",
    description: "We build intelligent automation systems — AI chatbots, voice agents, WhatsApp bots, and high-converting websites — that replace manual work with 24/7 execution.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ML Arc — AI Automation Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@mlarc_ai",
    creator: "@mlarc_ai",
    title: "ML Arc | AI Automation Agency",
    description: "AI chatbots, voice agents, WhatsApp automation & high-converting websites. 7–14 day delivery.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/favicon.ico" },
  category: "technology",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${inter.className} bg-white text-[#28384A] antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
