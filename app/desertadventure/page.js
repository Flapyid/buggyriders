import { generateMetadata as generateSEOMetadata, servicesSEO, generateStructuredData } from "../utils/seo";
import HomePage from "../HomeClient";

export const metadata = generateSEOMetadata(servicesSEO.desertadventure);

export default function DesertAdventurePage() {
  const structuredData = [
    generateStructuredData({
      type: "Service",
      name: "Desert Safari Dubai",
      description: "Discover the magic of Dubai's desert with comprehensive safari packages including dune bashing, camel rides, cultural experiences, and traditional entertainment.",
      services: [
        { name: "Desert Safari", description: "Complete desert adventure packages with entertainment" }
      ],
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Desert Safari", path: "/desertadventure" }
      ]
    })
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
    </>
  );
}