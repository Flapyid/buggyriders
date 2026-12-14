import { generateMetadata as generateSEOMetadata, servicesSEO, generateStructuredData } from "../utils/seo";
import HomePage from "../HomeClient";
import SeoIntro from "../components/SeoIntro";
import FaqSection from "../components/FaqSection";
import { quadFaqs, faqSchema } from "../data/faqs";
import { polarisTwoSeater, canAm, quad } from "../data/prices";

export const metadata = generateSEOMetadata(servicesSEO.quadbike);

export default function QuadBikePage() {
  const structuredData = [
    generateStructuredData({
      type: "Service",
      name: "Quad Bike Rental Dubai", 
      description: "Explore Dubai's stunning desert landscape on powerful quad bikes. Safe, guided ATV tours with professional instruction for all skill levels.",
      services: [
        { name: "Quad Bike Tours", description: "Guided ATV tours through desert landscapes" }
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Quad Bike Tours", path: "/quadbike" }
      ]
    }),
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Quad Bike Rental Dubai",
      "description": "Explore Dubai's stunning desert landscape on powerful quad bikes with guided ATV tours",
      "brand": {
        "@type": "Brand",
        "name": "Buggy Riders Dubai"
      },
      "category": "Desert Adventure Tours",
      "offers": quad.map((r) => ({
        "@type": "Offer",
        "name": `Quad Bike ${r.duration}`,
        "price": r.newPrice,
        "priceCurrency": "AED",
        "availability": "https://schema.org/InStock",
        "url": "https://buggyriders.com/quadbike"
      }))
    },
    faqSchema(quadFaqs)
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />
      <HomePage />
      <SeoIntro
        heading="Quad Bike Rides in the Dubai Desert from 149 AED"
        paragraphs={[
          `Explore the Dubai desert on a quad bike from ${quad[0].newPrice} AED. Our guided quad rides take you across the red dunes with a safety briefing first, so it is a great choice for first-timers, couples and groups.`,
          "All rides include a helmet, goggles and gloves, an experienced guide and refreshments. Book your slot in minutes on WhatsApp.",
        ]}
        points={[
          `30 minutes: ${quad[0].newPrice} AED`,
          `1 hour: ${quad[1].newPrice} AED`,
          `2 hours: ${quad[2].newPrice} AED`,
          "Guided ride with safety briefing",
          "Helmet, goggles and gloves included",
          "Easy booking on WhatsApp",
        ]}
      />
      <FaqSection faqs={quadFaqs} title="Quad Bike Dubai: FAQ" />
    </>
  );
}