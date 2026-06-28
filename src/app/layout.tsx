import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bwebsolutions.com"),
  title: {
    default: "B Web Solutions | Digital Transformation Engineering Company",
    template: "%s | B Web Solutions",
  },
  description:
    "B Web Solutions designs, builds, and scales websites, business systems, AI automations, SaaS products, and digital operating systems.",
  openGraph: {
    title: "B Web Solutions",
    description: "We engineer digital businesses.",
    url: "https://bwebsolutions.com",
    siteName: "B Web Solutions",
    images: [
      {
        url: "/visuals/engineering-system.svg",
        width: 1200,
        height: 900,
        alt: "B Web Solutions digital transformation architecture",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "B Web Solutions",
    description: "Digital Transformation Engineering Company for websites, platforms, AI automation, SaaS, and operating systems.",
    images: ["/visuals/engineering-system.svg"],
  },
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "B Web Solutions",
  url: "https://bwebsolutions.com",
  slogan: "We engineer digital businesses.",
  description:
    "B Web Solutions designs, builds, and scales websites, business systems, AI automations, SaaS products, and digital operating systems.",
  serviceType: [
    "Website Design & Development",
    "Web Applications",
    "SaaS Development",
    "AI Automation",
    "Business Process Automation",
    "Digital Strategy Consulting",
  ],
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does B Web Solutions build?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "B Web Solutions builds websites, web applications, business operating systems, AI automations, SaaS products, and institutional platforms.",
      },
    },
    {
      "@type": "Question",
      name: "Does B Web Solutions only design websites?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The company is positioned as a Digital Transformation Engineering Company focused on strategy, systems, automation, and product engineering.",
      },
    },
    {
      "@type": "Question",
      name: "How can a business start a project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A business can book a strategy session or submit a proposal request with its goals, budget, timeline, and required services.",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Script
          id="organization-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Script
          id="faq-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
