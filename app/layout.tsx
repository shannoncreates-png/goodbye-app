import type { Metadata } from "next";
import { DM_Serif_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-serif",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://goodbyedearthing.com";

export const metadata: Metadata = {
  title: "Goodbye, dear thing. — The Decluttering App That Tells You What to Keep, Sell, or Donate",
  description:
    "Answer 10 questions about any item you own. Get an instant keep/donate verdict plus a live resale value pulled from real sold listings on eBay and Poshmark.",
  robots: { index: true, follow: true },
  authors: [{ name: "Goodbye, dear thing." }],
  openGraph: {
    title: "Goodbye, dear thing. — Keep, Sell, or Donate?",
    description:
      "Answer 10 questions about any item you own. Get an instant keep/donate verdict plus a live resale value pulled from real sold listings on eBay and Poshmark.",
    type: "website",
    siteName: "Goodbye, dear thing.",
    url: APP_URL,
    images: [{ url: `${APP_URL}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Goodbye, dear thing. — Keep, Sell, or Donate?",
    description:
      "Answer 10 questions about any item you own. Get an instant keep/donate verdict plus a live resale value pulled from real sold listings on eBay and Poshmark.",
    images: [`${APP_URL}/og-image.png`],
  },
  alternates: {
    canonical: APP_URL,
    languages: {
      "en-US": APP_URL,
      "en-GB": APP_URL,
      "en-AU": APP_URL,
      "en-CA": APP_URL,
    },
  },
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Goodbye, dear thing.",
  description:
    "A free decluttering tool that helps you decide whether to keep, sell, or donate items using 10 psychology-backed questions and live AI-powered resale pricing.",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  publisher: {
    "@type": "Organization",
    name: "Goodbye, dear thing.",
    url: APP_URL,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is Goodbye, dear thing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A free decluttering tool that helps you decide whether to keep, sell, or donate items using 10 psychology-backed questions and live AI-powered resale pricing.",
      },
    },
    {
      "@type": "Question",
      name: "How does the value tool work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You upload a photo and optionally type the brand or item details. Claude AI identifies the item, then searches real recently-sold listings on eBay and Poshmark to determine actual current market value.",
      },
    },
    {
      "@type": "Question",
      name: "Is it free to use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, completely free.",
      },
    },
    {
      "@type": "Question",
      name: "What kinds of items can I assess?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Clothing, electronics, furniture, kitchenware, sports equipment, accessories, books, toys — anything with a resale market.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate is the valuation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It's based on real recent sold listings rather than estimates, so it's typically within 15–20% of what you'd actually sell for.",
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
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        {/* GTM HEAD: replace GTM-XXXXXXX with your container ID and uncomment */}
        {/* <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-XXXXXXX');` }} /> */}
      </head>
      <body className={`${dmSerifDisplay.variable} ${dmSans.variable}`}>
        {/* GTM BODY: replace GTM-XXXXXXX with your container ID and uncomment */}
        {/* <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style={{display:"none",visibility:"hidden"}}></iframe></noscript> */}
        {children}
      </body>
    </html>
  );
}
