import ServicesShowcase from "@/components/services/ServicesShowcase";
import { pageMetadata } from "@/app/site-metadata";

export const metadata = pageMetadata(
  "/services",
  "Digital Agency in Dharamshala — Web, App, Marketing, Photoshoot & SEO | Netcoder",
  "Netcoder Digital Studio offers website & app development, digital marketing, product photoshoots, reels & content creation, branding, typography systems, and local SEO in Dharamshala, Kangra, Himachal Pradesh, and across India.",
);

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Netcoder Digital Studio",
  url: "https://www.netcoder.in/services",
  image: "https://www.netcoder.in/site-assets/images/logo.webp",
  description:
    "Full-service digital agency in Dharamshala specializing in web & app development, digital marketing, SEO, branding, typography, content creation, and product photoshoots.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dharamshala",
    addressRegion: "Himachal Pradesh",
    addressCountry: "IN",
  },
  areaServed: ["Dharamshala", "Kangra", "Himachal Pradesh", "India"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital Agency Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web & App Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Digital Marketing & Ads" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Local & Technical SEO" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Product Photoshoot" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Content Creation & Reels" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Branding & Typography Systems" } },
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <ServicesShowcase />
    </>
  );
}
