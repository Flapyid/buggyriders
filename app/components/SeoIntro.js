export default function SeoIntro({ heading, paragraphs, points }) {
  return (
    <section className="w-full bg-gray-50 px-4 md:px-20 py-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-orange-600 mb-5">{heading}</h2>
        {paragraphs.map((t, i) => (
          <p key={i} className="text-gray-800 text-base md:text-lg leading-relaxed mb-4">{t}</p>
        ))}
        {points && (
          <ul className="grid sm:grid-cols-2 gap-3 mt-4">
            {points.map((pt) => (
              <li key={pt} className="flex items-start gap-2 text-gray-800">
                <span className="text-orange-600 font-bold">✓</span>{pt}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
