import { polarisTwoSeater, canAm, quad } from "./prices";

const p = (arr) => arr.map((x) => `${x.duration}: ${x.newPrice} AED`).join(", ");

const booking = {
  q: "How do I book a ride?",
  a: "Message us on WhatsApp or call +971 58 682 5316, or use the enquiry button on this page. Tell us your date, time and number of people and we confirm your slot.",
};
const included = {
  q: "What is included in the ride?",
  a: "Every ride includes an experienced guide, a safety briefing, helmet, goggles and gloves, plus refreshments and snacks.",
};
const age = {
  q: "What is the minimum age to drive?",
  a: "Drivers must be 16 or older. Younger guests can ride as passengers with an adult driver.",
};
const pickup = {
  q: "Can you pick me up from my hotel?",
  a: "Message us on WhatsApp with your hotel or area and we will tell you the pickup options and timing.",
};
const bestTime = {
  q: "What is the best time for a desert ride?",
  a: "Morning and late afternoon rides are the most comfortable, and sunset rides give the best views and photos over the red dunes.",
};

export const buggyFaqs = [
  { q: "How much is a dune buggy ride in Dubai?", a: `Our Polaris 2-seater dune buggy costs ${p(polarisTwoSeater)}. Can-Am Maverick rides start from ${canAm[0].newPrice} AED for 30 minutes.` },
  included, age, booking, pickup, bestTime,
];

export const canamFaqs = [
  { q: "How much is a Can-Am buggy ride in Dubai?", a: `Can-Am Maverick 2-seat and 4-seat rides cost ${p(canAm)}.` },
  { q: "What is the difference between Can-Am and Polaris?", a: `The Can-Am Maverick is our high-power turbo buggy for riders who want more speed and bigger dunes. The Polaris 2-seater is a great first ride and starts from ${polarisTwoSeater[0].newPrice} AED.` },
  { q: "Do you have 4-seat Can-Am buggies?", a: "Yes. We have 2-seat and 4-seat Can-Am Maverick buggies at the same price, so families and groups can ride together." },
  included, age, booking, pickup,
];

export const quadFaqs = [
  { q: "How much is a quad bike ride in Dubai?", a: `Our desert quad bike rides cost ${p(quad)}.` },
  { q: "Is quad biking good for beginners?", a: "Yes. Every ride starts with a safety briefing, and a guide rides with you through the dunes at a pace that suits your group." },
  included, age, booking, pickup,
];

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
