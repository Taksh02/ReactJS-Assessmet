const features = [
  {
    title: "Fast Performance",
    desc: "Optimized components and clean code structure."
  },
  {
    title: "Responsive Design",
    desc: "Works perfectly on all screen sizes."
  },
  {
    title: "Modern UI",
    desc: "Minimal and professional design system."
  },
];

export default function Features() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}