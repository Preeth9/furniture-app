export default function WhyChooseUs() {
  const features = [
    { title: "Luxury Facilities", desc: "High-quality furniture for modern homes." },
    { title: "Affordable Prices", desc: "Stylish designs at reasonable prices." },
    { title: "Many Choices", desc: "Wide range of furniture styles to choose from." },
  ];

  return (
    <section className="px-6 md:px-12 py-16 text-center">
      <h3 className="text-2xl font-bold mb-10">Why Choosing Us</h3>
      <div className="grid md:grid-cols-3 gap-10">
        {features.map((f, idx) => (
          <div key={idx} className="space-y-2">
            <h4 className="font-semibold text-lg">{f.title}</h4>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
