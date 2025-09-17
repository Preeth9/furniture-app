import { Star } from "lucide-react";

const testimonials = [
  { id: 1, name: "Mary Star", review: "Best furniture I’ve ever bought!", rating: 5 },
  { id: 2, name: "Ben Jackson", review: "Amazing quality & fast delivery.", rating: 4 },
  { id: 3, name: "John Deo", review: "Affordable and stylish furniture.", rating: 5 },
];

export default function Testimonials() {
  return (
    <section className="px-6 md:px-12 py-16">
      <h3 className="text-2xl font-bold text-center mb-10">Our Client Reviews</h3>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white p-6 rounded-lg shadow">
            <p className="italic text-gray-600 mb-4">"{t.review}"</p>
            <div className="flex gap-1 mb-2">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-500" fill="yellow" />
              ))}
            </div>
            <h4 className="font-semibold">{t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
