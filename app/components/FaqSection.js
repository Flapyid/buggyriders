export default function FaqSection({ faqs, title = "Frequently Asked Questions" }) {
  return (
    <section className="w-full bg-white px-4 md:px-20 py-12">
      <h2 className="text-3xl md:text-4xl font-black text-orange-600 mb-6 text-center">{title}</h2>
      <div className="max-w-4xl mx-auto divide-y divide-gray-200 border border-gray-200 rounded-xl">
        {faqs.map((f) => (
          <details key={f.q} className="group p-4">
            <summary className="cursor-pointer list-none flex justify-between items-center font-semibold text-[#0e1c3c] text-base md:text-lg">
              {f.q}
              <span className="ml-4 text-orange-600 group-open:rotate-45 transition-transform text-2xl leading-none">+</span>
            </summary>
            <p className="mt-3 text-gray-700 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
