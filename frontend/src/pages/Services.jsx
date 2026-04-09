import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import carImg from "../assets/images/car.jpg";
import warehouseImg from "../assets/images/warehouse-storage.jpg";
import loadingImg from "../assets/images/loading-unloading.jpg";

const Services = () => {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className="py-20 bg-gray-50 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Our Services
        </h1>
        <p className="text-gray-600">
          Reliable solutions for all your relocation needs
        </p>
      </div>

      {/* SERVICES GRID */}
<div className="py-20 px-16 bg-gray-100">

  <div className="grid md:grid-cols-3 gap-10">

    {/* CARD */}
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">

      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
        alt="house shifting"
        className="h-48 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3">House Shifting</h3>
        <p className="text-gray-600">
          Safe and secure relocation services for your home with expert handling.
        </p>
      </div>

    </div>

    {/* CARD */}
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">

      <img
        src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df"
        alt="office relocation"
        className="h-48 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3">Office Relocation</h3>
        <p className="text-gray-600">
          Efficient office shifting with minimal downtime for your business.
        </p>
      </div>

    </div>

    {/* CARD */}
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">

      <img
        src={carImg}
        alt="car transport"
        className="h-48 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3">Car Transportation</h3>
        <p className="text-gray-600">
          Reliable vehicle transportation services across cities safely.
        </p>
      </div>

    </div>

    {/* CARD */}
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">

      <img
        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
        alt="packing"
        className="h-48 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3">Packing & Unpacking</h3>
        <p className="text-gray-600">
          High-quality packing materials and careful unpacking services.
        </p>
      </div>

    </div>

    {/* CARD */}
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">

      <img
        src={loadingImg}
        alt="loading"
        className="h-48 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3">Loading & Unloading</h3>
        <p className="text-gray-600">
          Professional loading and unloading with safety assurance.
        </p>
      </div>

    </div>

    {/* CARD */}
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">

      <img
        src={warehouseImg}
        alt="storage"
        className="h-48 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3">Warehouse & Storage</h3>
        <p className="text-gray-600">
          Secure storage solutions for short-term and long-term needs.
        </p>
      </div>

    </div>

  </div>

</div>


{/* HOW IT WORKS */}
<div className="py-20 px-16 bg-white text-center">

  <h2 className="text-3xl font-bold mb-16">
    How It Works
  </h2>

  <div className="relative">

    {/* CONNECTING LINE (desktop only) */}
    <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-gray-300"></div>

    <div className="grid md:grid-cols-4 gap-10 relative">

      {/* STEP */}
      <div className="flex flex-col items-center text-center relative z-10">

        <div className="bg-white p-4 rounded-full shadow-md mb-4">
          <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" strokeWidth="2"
            viewBox="0 0 24 24">
            <path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.6a2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 5 5l1.48-1.18a2 2 0 0 1 2.11-.45c.83.3 1.7.51 2.6.63a2 2 0 0 1 1.72 2z"/>
          </svg>
        </div>

        <h3 className="font-semibold text-lg mb-2">1. Book Service</h3>
        <p className="text-gray-600">
          Contact us or fill the form to schedule your move.
        </p>
      </div>

      {/* STEP */}
      <div className="flex flex-col items-center text-center relative z-10">

        <div className="bg-white p-4 rounded-full shadow-md mb-4">
          <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" strokeWidth="2"
            viewBox="0 0 24 24">
            <path d="M3 7l9-4 9 4-9 4-9-4z"/>
            <path d="M3 17l9 4 9-4"/>
            <path d="M3 12l9 4 9-4"/>
          </svg>
        </div>

        <h3 className="font-semibold text-lg mb-2">2. Packing</h3>
        <p className="text-gray-600">
          Our team packs your items safely using quality materials.
        </p>
      </div>

      {/* STEP */}
      <div className="flex flex-col items-center text-center relative z-10">

        <div className="bg-white p-4 rounded-full shadow-md mb-4">
          <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" strokeWidth="2"
            viewBox="0 0 24 24">
            <path d="M3 13h13v8H3z"/>
            <path d="M16 16h4l1-3h-5z"/>
            <circle cx="5.5" cy="18.5" r="1.5"/>
            <circle cx="18.5" cy="18.5" r="1.5"/>
          </svg>
        </div>

        <h3 className="font-semibold text-lg mb-2">3. Transportation</h3>
        <p className="text-gray-600">
          We transport your goods securely to the destination.
        </p>
      </div>

      {/* STEP */}
      <div className="flex flex-col items-center text-center relative z-10">

        <div className="bg-white p-4 rounded-full shadow-md mb-4">
          <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" strokeWidth="2"
            viewBox="0 0 24 24">
            <path d="M3 10l9-7 9 7v11H3z"/>
            <path d="M9 21V12h6v9"/>
          </svg>
        </div>

        <h3 className="font-semibold text-lg mb-2">4. Delivery</h3>
        <p className="text-gray-600">
          Safe and timely delivery at your new location.
        </p>
      </div>

    </div>

  </div>

</div>

{/* CTA SECTION */}
<div className="py-24 px-16 bg-gray-900 text-white text-center">

  <h2 className="text-4xl font-bold mb-6">
    Ready to Move with Ease?
  </h2>

  <p className="text-gray-400 mb-10 max-w-xl mx-auto">
    Get a quick quote or contact us today for safe and hassle-free relocation services.
  </p>

  <div className="flex justify-center gap-6 flex-wrap">

    {/* BUTTON 1 */}
    <button className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-200 transition">
      Get Free Quote
    </button>

    {/* BUTTON 2 */}
    <button className="border border-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition">
      Call Now
    </button>

  </div>

</div>

      <Footer />
    </>
  );
};

export default Services;