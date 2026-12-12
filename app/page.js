import { generateMetadata as generateSEOMetadata, defaultSEO } from "./utils/seo";
import HomeClient from "./HomeClient";
import FaqSection from "./components/FaqSection";
import { buggyFaqs, faqSchema } from "./data/faqs";

export const metadata = generateSEOMetadata({
  title: defaultSEO.title,
  description: defaultSEO.description,
  keywords: defaultSEO.keywords,
  path: "/"
});

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(buggyFaqs)) }} />
      <HomeClient />
      <FaqSection faqs={buggyFaqs} />
    </>
  );
}
