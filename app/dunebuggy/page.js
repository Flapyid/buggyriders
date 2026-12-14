import { generateMetadata as generateSEOMetadata, servicesSEO, generateStructuredData } from "../utils/seo";
import HomePage from "../HomeClient";
import SeoIntro from "../components/SeoIntro";
import FaqSection from "../components/FaqSection";
import { buggyFaqs, faqSchema } from "../data/faqs";
import { polarisTwoSeater, canAm, quad } from "../data/prices";

export const metadata = generateSEOMetadata(servicesSEO.dunebuggy);

export default function DuneBuggyPage() {
  const structuredData = [
    generateStructuredData({
      type: "Service",
      name: "Dune Buggy Rental Dubai",
      description: "Guided Polaris and Can-Am dune buggy rides in Dubai's red dunes, from 280 AED for 30 minutes.",
      services: [
        { name: "Dune Buggy Rental", description: "Premium dune buggy adventures in Dubai desert" }
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Dune Buggy Rental", path: "/dunebuggy" }
      ]
    }),
    {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Dune Buggy Rental Dubai",
      "description": "Experience extreme desert adventures with our premium dune buggy rental service in Dubai",
      "brand": {
        "@type": "Brand",
        "name": "Buggy Riders Dubai"
      },
      "category": "Desert Adventure Tours",
      "offers": [
        ...polarisTwoSeater.map((r) => ({ ...r, label: "Polaris 2-Seater" })),
        ...canAm.map((r) => ({ ...r, label: "Can-Am Maverick" })),
      ].map((r) => ({
        "@type": "Offer",
        "name": `${r.label} ${r.duration}`,
        "price": r.newPrice,
        "priceCurrency": "AED",
        "availability": "https://schema.org/InStock",
        "url": "https://buggyriders.com/dunebuggy"
      }))
    },
    faqSchema(buggyFaqs)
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
        heading="Dune Buggy Rental in Dubai from 280 AED"
        paragraphs={[
          `Ride the red dunes of the Dubai desert in a Polaris dune buggy. Our 2-seater Polaris costs ${polarisTwoSeater[0].newPrice} AED for 30 minutes and ${polarisTwoSeater[1].newPrice} AED for 1 hour, one of the best prices in Dubai for a guided buggy ride.`,
          `Want more power? Choose the 2000cc Polaris RZR Pro R or a Can-Am Maverick from ${canAm[0].newPrice} AED. Every ride is led by an experienced desert guide, with a safety briefing and all safety gear included, so beginners and experienced drivers can both enjoy the dunes.`,
        ]}
        points={[
          `Polaris 2-seater: ${polarisTwoSeater[0].newPrice} AED / 30 min`,
          `Polaris 2-seater: ${polarisTwoSeater[1].newPrice} AED / 1 hour`,
          `Can-Am Maverick: from ${canAm[0].newPrice} AED`,
          "1, 2 and 4 seat buggies",
          "Helmet, goggles and gloves included",
          "Easy booking on WhatsApp",
        ]}
      />
      <FaqSection faqs={buggyFaqs} title="Dune Buggy Dubai: FAQ" />
    </>
  );
}