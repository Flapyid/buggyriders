import { generateMetadata as generateSEOMetadata, servicesSEO, generateStructuredData } from "../utils/seo";
import CanamClient from "./CanamClient";
import SeoIntro from "../components/SeoIntro";
import FaqSection from "../components/FaqSection";
import { canamFaqs, faqSchema } from "../data/faqs";
import { canAm } from "../data/prices";

export const metadata = generateSEOMetadata(servicesSEO.canam);

export default function CanamPage() {
  const structuredData = [
    generateStructuredData({
      type: "Service",
      name: "Can-Am Buggy Rental Dubai",
      description: servicesSEO.canam.description,
      services: [{ name: "Can-Am Maverick Buggy Ride", description: "Guided Can-Am Maverick desert rides in Dubai, 2 and 4 seats" }],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Can-Am Buggy Dubai", path: "/canam" },
      ],
    }),
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Can-Am Maverick Dune Buggy Ride Dubai",
      description: servicesSEO.canam.description,
      brand: { "@type": "Brand", name: "Buggy Riders Dubai" },
      offers: canAm.map((r) => ({
        "@type": "Offer",
        name: `Can-Am Maverick ${r.duration}`,
        price: r.newPrice,
        priceCurrency: "AED",
        availability: "https://schema.org/InStock",
        url: "https://buggyriders.com/canam",
      })),
    },
    faqSchema(canamFaqs),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <CanamClient />
      <SeoIntro
        heading="Drive a Can-Am Maverick in the Dubai Desert"
        paragraphs={[
          `The Can-Am Maverick is one of the most exciting ways to ride the red dunes of Dubai. With turbo power, long-travel suspension and a full roll cage, it climbs big dunes with ease and gives you a real off-road thrill, from ${canAm[0].newPrice} AED for 30 minutes.`,
          "Our Can-Am rides are guided by experienced desert guides who choose the route for your group, so first-time drivers and experienced riders both get the most out of every minute. Pick a 2-seat Maverick for couples or a 4-seat Maverick for families and friends.",
        ]}
        points={[
          `30 minutes: ${canAm[0].newPrice} AED`,
          `1 hour: ${canAm[1].newPrice} AED`,
          `2 hours: ${canAm[2].newPrice} AED`,
          "2-seat and 4-seat buggies, same price",
          "Helmet, goggles and gloves included",
          "Experienced guide and safety briefing",
          "Refreshments and snacks",
          "Easy booking on WhatsApp",
        ]}
      />
      <FaqSection faqs={canamFaqs} title="Can-Am Buggy Dubai: FAQ" />
    </>
  );
}
