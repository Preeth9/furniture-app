export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-24 bg-gray-50">
      <div className="md:w-1/2 space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          Make Your Interior More <br /> Minimalistic & Modern
        </h2>
        <p className="text-gray-600 max-w-md">
          Turn your room into a beautiful and cozy space with furniture designed for modern living.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-lg">
          Shop Now
        </button>
      </div>
      <div className="md:w-1/2 mt-8 md:mt-0">
        <img src="/furniture-app/images/sofa.jpg" alt="Sofa" className="rounded-xl shadow-lg" />
      </div>
    </section>
  );
}
