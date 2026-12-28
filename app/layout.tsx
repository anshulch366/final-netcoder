import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteOrigin } from "./site-metadata";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteLayout from "@/components/layout/SiteLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import Announcement6 from "@/components/ui/announcement-6";
import "./globals.css";

const DEFAULT_TITLE = "Best IT Training Institute in Himachal Pradesh | Dharamshala & Kangra | Netcoder Technology";
const DEFAULT_DESCRIPTION =
  "Netcoder Technology is a leading IT training institute in Dharamshala & Kangra, Himachal Pradesh offering practical On-Campus and Live Online courses in Full Stack Development, Data Science & AI, Data Analytics, Digital Marketing, UI/UX Design, Graphic Design, and Cyber Security with placement support.";

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Netcoder Technology",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "best IT training institute in Himachal Pradesh",
    "IT courses in Dharamshala",
    "computer institute in Kangra",
    "coding classes in Dharamshala",
    "Full Stack Development course Dharamshala",
    "Data Science and AI course Himachal Pradesh",
    "Data Analytics course Power BI SQL Kangra",
    "Digital Marketing course Dharamshala",
    "UI UX design course Himachal Pradesh",
    "Graphic Design course Dharamshala",
    "Cyber Security and Ethical Hacking course Kangra",
    "online IT mentorship courses India",
    "industrial training in Dharamshala",
    "Netcoder Technology Dharamshala",
  ],
  alternates: {
    canonical: siteOrigin.href,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Netcoder Technology",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: siteOrigin.href,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-HP",
    "geo.placename": "Dharamshala, Kangra, Himachal Pradesh",
    "ICBM": "32.2190, 76.3234",
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: "Netcoder Technology",
    url: siteOrigin.href,
    description: DEFAULT_DESCRIPTION,
    areaServed: [
      { "@type": "City", name: "Dharamshala" },
      { "@type": "AdministrativeArea", name: "Kangra" },
      { "@type": "City", name: "Palampur" },
      { "@type": "City", name: "McLeod Ganj" },
      { "@type": "City", name: "Hamirpur" },
      { "@type": "City", name: "Mandi" },
      { "@type": "City", name: "Una" },
      { "@type": "City", name: "Shimla" },
      { "@type": "State", name: "Himachal Pradesh" },
      { "@type": "Country", name: "India" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dharamshala",
      addressRegion: "Himachal Pradesh",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.instagram.com/netcodertechnology?knvt=ZHBiYWxrdXN2ampw",
      "https://www.facebook.com/share/1A4aHPyWvY/?mibextid=wwXIfr",
      "https://youtube.com/@netcodertechnology?si=97WqnXpOxecOeqL7",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT Training & Online Mentorship Programs",
      itemListElement: [
        { "@type": "Course", name: "Full Stack & Native App Development", url: `${siteOrigin.origin}/web-app-online` },
        { "@type": "Course", name: "Data Science & AI", url: `${siteOrigin.origin}/data-science-online` },
        { "@type": "Course", name: "Data Analytics (Power BI & SQL)", url: `${siteOrigin.origin}/data-analytics-online` },
        { "@type": "Course", name: "Digital Marketing & SEO", url: `${siteOrigin.origin}/digital-marketing-online` },
        { "@type": "Course", name: "Ethical Hacking & Cyber Security", url: `${siteOrigin.origin}/ethical-hacking-online` },
        { "@type": "Course", name: "Foundation Graphic Design", url: `${siteOrigin.origin}/foundation-graphic` },
        { "@type": "Course", name: "UI/UX Design", url: `${siteOrigin.origin}/ui-ux` },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Netcoder Technology",
    url: siteOrigin.href,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which is the best IT training institute in Dharamshala and Kangra, Himachal Pradesh?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Netcoder Technology in Dharamshala (Kangra, Himachal Pradesh) offers practical, project-based IT training with 1:1 mentorship, live industry projects, certification, and placement support across classroom and live online batches.",
        },
      },
      {
        "@type": "Question",
        name: "What IT courses does Netcoder Technology offer in Himachal Pradesh?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Netcoder Technology offers Full Stack Web & App Development, Data Science & Machine Learning, Data Analytics (Power BI, SQL, Excel), Digital Marketing & SEO, Cyber Security & Ethical Hacking, Graphic Design, UI/UX Design, 2D/3D Animation, and Python Software Engineering.",
        },
      },
      {
        "@type": "Question",
        name: "Are both On-Campus and Live Online batches available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Learners can attend hands-on classroom sessions in Dharamshala or join live interactive online mentorship programs from anywhere in Kangra, Himachal Pradesh, or India.",
        },
      },
    ],
  },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <PageTransition>
          <SiteLayout header={<Header />} footer={<Footer />}>{children}</SiteLayout>
        </PageTransition>
        <Announcement6 />
      </body>
    </html>
  );
}
