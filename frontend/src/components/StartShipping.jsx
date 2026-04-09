import truck from "../assets/images/truck.jfif"; // 👉 your image

const StartShipping = () => {
  return (
    <div className="py-20 px-10 bg-gray-50">

      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl font-bold mb-4">
            Ready to move your goods?
          </h2>

          <p className="text-gray-600 mb-6">
            Book your shipment now with Shubham Packers and Movers and experience hassle-free relocation.
          </p>

          <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">
            Start Shipping
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center">
          <img
            src={truck}
            alt="truck"
            className="w-[500px] rounded-xl shadow-lg"
          />
        </div>

      </div>

    </div>
  );
};

export default StartShipping;