const ServicesSection = () => {
  return (
    <div className="py-20 px-10 bg-white">
      <h2 className="text-3xl font-bold mb-10">
        Solutions for enterprises of all sizes
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {/* CARD 1 */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
            alt="parcel"
            className="h-60 w-full object-cover"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">
              Express Parcel
            </h3>

            <p className="text-gray-600 mb-4">
              Send shipments across India with fastest delivery services.
            </p>

            <button className="bg-black text-white px-5 py-2 rounded">
              Get Started →
            </button>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
            alt="truck"
            className="h-60 w-full object-cover"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">
              Part Truck Load
            </h3>

            <p className="text-gray-600 mb-4">
              Cost-effective bulk shipping solutions for businesses.
            </p>

            <button className="bg-black text-white px-5 py-2 rounded">
              Get Started →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServicesSection;