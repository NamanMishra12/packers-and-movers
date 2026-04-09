import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

const About = () => {
  const [openVideo, setOpenVideo] = useState(false);
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="relative h-[90vh] w-full">

        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
          alt="logistics"
          className="absolute w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute w-full h-full bg-gray-900/60"></div>


        {/* Content */}
        <div className="relative z-10 flex items-center h-full px-16">
          <div className="text-white max-w-2xl">

            <h1 className="text-5xl font-bold leading-tight mb-6">
              We are building the{" "}
              <span className="text-red-500">Operating System</span> for Commerce
            </h1>

            <p className="text-gray-300 text-lg">
              Powering seamless logistics solutions for businesses across India.
            </p>

          </div>
        </div>
      </div>

      {/* ABOUT CONTENT */}
      <div className="py-20 px-16 bg-gray-50">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT TEXT */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              We are Shubham Packers & Movers
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              We provide reliable and efficient relocation services across India.
              Our mission is to simplify logistics and make moving stress-free for our customers.
            </p>

            <p className="text-gray-600 leading-relaxed">
              With experienced professionals and modern equipment, we ensure safe handling,
              timely delivery, and complete customer satisfaction.
            </p>
          </div>

          {/* RIGHT VIDEO CARD */}
          <div
            onClick={() => setOpenVideo(true)}
            className="relative cursor-pointer group"
          >
            {/* Thumbnail */}
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
              alt="video"
              className="rounded-xl shadow-lg"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gray-900/30 rounded-xl"></div>

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                ▶
              </div>
            </div>
          </div>
          {openVideo && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

              {/* Close */}
              <button
                onClick={() => setOpenVideo(false)}
                className="absolute top-6 right-8 text-white text-3xl"
              >
                ✕
              </button>

              {/* Video */}
              <div className="w-[80%] max-w-3xl">
                <iframe
                  width="100%"
                  height="400"
                  src="https://www.youtube.com/embed/tgbNymZ7vqY"
                  title="video"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* STATS SECTION */}
<div className="py-20 px-16 bg-gradient-to-b from-white to-gray-100 text-center">

  <div className="grid md:grid-cols-4 gap-10">

    {/* CARD */}
    <div className="p-6 rounded-2xl backdrop-blur-md bg-white/40 border border-white/30 shadow-md hover:bg-white hover:shadow-xl transition duration-300">
      
      {/* ICON */}
      <div className="mb-4 flex justify-center">
        <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" strokeWidth="2"
          viewBox="0 0 24 24">
          <path d="M3 7l9-4 9 4-9 4-9-4z" />
          <path d="M3 17l9 4 9-4" />
          <path d="M3 12l9 4 9-4" />
        </svg>
      </div>

      <h2 className="text-4xl font-bold">10K+</h2>
      <p className="text-gray-600 mt-2">Successful Moves</p>
    </div>

    {/* CARD */}
    <div className="p-6 rounded-2xl backdrop-blur-md bg-white/40 border border-white/30 shadow-md hover:bg-white hover:shadow-xl transition duration-300">
      
      <div className="mb-4 flex justify-center">
        <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" strokeWidth="2"
          viewBox="0 0 24 24">
          <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z"/>
        </svg>
      </div>

      <h2 className="text-4xl font-bold">500+</h2>
      <p className="text-gray-600 mt-2">Cities Covered</p>
    </div>

    {/* CARD */}
    <div className="p-6 rounded-2xl backdrop-blur-md bg-white/40 border border-white/30 shadow-md hover:bg-white hover:shadow-xl transition duration-300">
      
      <div className="mb-4 flex justify-center">
        <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" strokeWidth="2"
          viewBox="0 0 24 24">
          <path d="M12 17l-5 3 1-5-4-4 5-.5L12 6l2 4.5 5 .5-4 4 1 5z"/>
        </svg>
      </div>

      <h2 className="text-4xl font-bold">99%</h2>
      <p className="text-gray-600 mt-2">Customer Satisfaction</p>
    </div>

    {/* CARD */}
    <div className="p-6 rounded-2xl backdrop-blur-md bg-white/40 border border-white/30 shadow-md hover:bg-white hover:shadow-xl transition duration-300">
      
      <div className="mb-4 flex justify-center">
        <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" strokeWidth="2"
          viewBox="0 0 24 24">
          <path d="M3 5h18M3 12h18M3 19h18"/>
        </svg>
      </div>

      <h2 className="text-4xl font-bold">24/7</h2>
      <p className="text-gray-600 mt-2">Customer Support</p>
    </div>

  </div>

</div>

{/* MISSION / VISION SECTION */}
<div className="py-20 px-16 bg-gray-50">

  <h2 className="text-3xl font-bold text-center mb-12">
    Our Core Values
  </h2>

  <div className="grid md:grid-cols-3 gap-10">

    {/* CARD 1 */}
    <div className="p-8 rounded-2xl border shadow-sm hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
      <p className="text-gray-600 leading-relaxed">
        To provide seamless, reliable and affordable relocation services 
        that simplify logistics for individuals and businesses.
      </p>
    </div>

    {/* CARD 2 */}
    <div className="p-8 rounded-2xl border shadow-sm hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-4">Our Vision</h3>
      <p className="text-gray-600 leading-relaxed">
        To become India's most trusted logistics partner by delivering 
        excellence and innovation in every move.
      </p>
    </div>

    {/* CARD 3 */}
    <div className="p-8 rounded-2xl border shadow-sm hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-4">Our Values</h3>
      <p className="text-gray-600 leading-relaxed">
        Customer satisfaction, transparency, and safety are at the core 
        of everything we do.
      </p>
    </div>

  </div>

</div>

      <Footer />
    </>
  );
};

export default About;