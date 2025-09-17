const products = [
  { id: 1, name: "Sakarias Armchair", price: "$392", image:"/furniture-app/images/chair1.jpeg"},
  { id: 2, name: "Modern Chair", price: "$420", image:"/furniture-app/images/chair2.jpeg"},
  { id: 3, name: "Lounge Chair", price: "$450", image: "/furniture-app/images/chair3.jpeg"},
  { id: 4, name: "Nyantoro Chair", price: "$399", image: "/furniture-app/images/chair4.webp"},
];

export default function Products() {
  return (
    <section className="px-6 md:px-12 py-16 bg-gray-50">
      <h3 className="text-2xl font-bold text-center mb-10">Best Selling Products</h3>
      <div className="grid md:grid-cols-4 gap-8">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded-lg shadow text-center">
            <img src= {p.image} alt={p.name} className="rounded-lg mb-4 mx-auto w-64 h-64 object-cover" />
            <h4 className="font-semibold">{p.name}</h4>
            <p className="text-gray-600">{p.price}</p>
            <button className="mt-4 bg-black text-white px-4 py-2 rounded-lg w-full">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
