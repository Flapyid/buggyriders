import Script from "next/script";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-6 text-center">
      {/* Google Ads conversion: Book appointment */}
      <Script id="aw-conversion-book-appointment" strategy="afterInteractive">
        {`gtag('event', 'conversion', {'send_to': 'AW-590496370/LVlICOGz4qgbEPKEyZkC'});`}
      </Script>

      <h1 className="text-3xl md:text-4xl font-extrabold text-[#0e1c3c]">
        Thank you! Your enquiry was received.
      </h1>
      <p className="text-gray-700 max-w-2xl">
        Our team will reach out shortly to confirm your booking details. If you
        need instant assistance, tap the WhatsApp button anywhere on the site.
      </p>
      <Link
        href="/"
        className="inline-block bg-[#f05b00] hover:bg-[#fa670c] text-white font-semibold px-6 py-3 rounded-full"
      >
        Back to Home
      </Link>
    </main>
  );
}
