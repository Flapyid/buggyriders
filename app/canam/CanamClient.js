"use client";
import { tagMessage } from "../utils/whatsapp";
import { useState } from "react";
import Image from "next/image";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import twoSeat from "../../assets/images/services/two-seater-canam-buggy-tour.webp";
import fourSeat from "../../assets/images/services/four-seater-canam-buggy-tour.webp";
import QuickEnquiryModal from "../pages/QuickEnquiryModal";
import { PHNumber } from "../phone";
import { canAm } from "../data/prices";
import { trackWhatsApp, trackCall } from "../utils/track";

const cards = [
  { id: "canam-2", title: "Can-Am Maverick 2-Seater", image: twoSeat },
  { id: "canam-4", title: "Can-Am Maverick 4-Seater", image: fourSeat },
];

function openWhatsApp(title, duration) {
  trackWhatsApp();
  const msg = `Hi Buggy Riders, I want to book: ${title}${duration ? ` (${duration})` : ""}. Date / time: `;
  window.open(`https://wa.me/${PHNumber}?text=${encodeURIComponent(tagMessage(msg))}`, "_blank");
}

export default function CanamClient() {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState("Can-Am Maverick");

  return (
    <>
      <section className="relative w-full min-h-[70vh] flex items-center justify-center px-4 overflow-hidden">
        <Image src={twoSeat} alt="Red Can-Am Maverick buggy on Dubai red dunes" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30" />
        <div className="relative z-10 text-center max-w-4xl py-16">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Can-Am Maverick Dune Buggy Dubai
          </h1>
          <p className="text-xl sm:text-2xl text-white font-semibold mb-8">
            30 minutes {canAm[0].newPrice} AED · 1 hour {canAm[1].newPrice} AED · 2 &amp; 4 seats
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => openWhatsApp("Can-Am Maverick")} className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold text-lg rounded-full flex items-center justify-center gap-2 shadow-lg">
              <FaWhatsapp className="text-2xl" /> Book on WhatsApp
            </button>
            <a href={`tel:+${PHNumber}`} onClick={trackCall} className="px-8 py-4 bg-white text-orange-600 font-bold text-lg rounded-full flex items-center justify-center gap-2 shadow-lg">
              <FaPhoneAlt /> Call +971 58 682 5316
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-20 py-12 bg-white">
        <h2 className="text-3xl md:text-4xl font-black text-orange-600 mb-8 text-center">Can-Am Buggy Prices</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cards.map((c) => (
            <div key={c.id} className="border border-gray-300 hover:border-[#f05b00] rounded-2xl shadow-lg overflow-hidden bg-white">
              <Image src={c.image} alt={`${c.title} Dubai desert ride`} width={700} height={450} className="w-full h-56 md:h-72 object-cover" />
              <div className="p-5">
                <h3 className="text-2xl font-bold text-[#f05b00] uppercase mb-1">{c.title}</h3>
                <p className="text-gray-700 mb-4">Driver age: 16+ · Guided ride · Safety gear included</p>
                <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
                  <thead className="bg-[#0e1c3c] text-white">
                    <tr><th className="px-3 py-2 text-left">Duration</th><th className="px-3 py-2 text-left">Price</th><th className="px-3 py-2" /></tr>
                  </thead>
                  <tbody>
                    {canAm.map((row) => (
                      <tr key={row.duration} className="border-t border-gray-200">
                        <td className="px-3 py-2 font-semibold">{row.duration}</td>
                        <td className="px-3 py-2">
                          <span className="line-through text-gray-400 mr-2">{row.oldPrice}</span>
                          <span className="font-bold text-[#0e1c3c]">{row.newPrice} AED</span>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <button onClick={() => openWhatsApp(c.title, row.duration)} className="text-sm bg-green-500 hover:bg-green-600 text-white font-semibold px-3 py-1 rounded-full">Book</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <button onClick={() => { setService(c.title); setOpen(true); }} className="mt-4 w-full bg-[#0e1c3c] hover:bg-[#1a2d52] text-white font-semibold py-3 rounded-xl">
                  ENQUIRY NOW
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <QuickEnquiryModal isOpen={open} onClose={() => setOpen(false)} serviceName={service} />
    </>
  );
}
