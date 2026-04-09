// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";

// const Contact = () => {
//   return (
//     <>
//       <Navbar />

//       {/* HERO */}
//       <div className="py-20 bg-gray-50 text-center">
//         <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
//         <p className="text-gray-600">
//           Get in touch with us for your relocation needs
//         </p>
//       </div>

//       {/* CONTACT SECTION */}
// <div className="py-20 px-16 bg-gray-100">

//   <div className="grid md:grid-cols-2 gap-12">

//     {/* LEFT - FORM */}
//     <div className="bg-white/80 backdrop-blur-md p-8 rounded-xl shadow">

//       <h2 className="text-2xl font-bold mb-6">Send a Message</h2>

//       <input
//         placeholder="Your Name"
//         className="w-full mb-4 p-3 border border-gray-300 bg-white rounded focus:outline-none focus:ring-2 focus:ring-black/20"
//       />

//       <input
//         placeholder="Phone Number"
//         className="w-full mb-4 p-3 border border-gray-300 bg-white rounded focus:outline-none focus:ring-2 focus:ring-black/20"
//       />

//       <input
//         placeholder="Email Address"
//         className="w-full mb-4 p-3 border border-gray-300 bg-white rounded focus:outline-none focus:ring-2 focus:ring-black/20"
//       />

//       <textarea
//         placeholder="Your Message"
//         rows="4"
//         className="w-full mb-4 p-3 border border-gray-300 bg-white rounded focus:outline-none focus:ring-2 focus:ring-black/20"
//       ></textarea>

//       <button className="bg-black text-white px-6 py-3 rounded w-full hover:bg-gray-800 transition">
//         Send Message
//       </button>

//     </div>

//     {/* RIGHT - INFO */}
//     <div className="space-y-6">

//       <div className="p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition">
//         <h3 className="font-semibold text-lg mb-2">📍 Address</h3>
//         <p className="text-gray-600">Delhi, India</p>
//       </div>

//       <div className="p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition">
//         <h3 className="font-semibold text-lg mb-2">📞 Phone</h3>
//         <p className="text-gray-600">+91 9876543210</p>
//       </div>

//       <div className="p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition">
//         <h3 className="font-semibold text-lg mb-2">✉️ Email</h3>
//         <p className="text-gray-600">info@shubhampackers.com</p>
//       </div>

//       <div className="p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition">
//         <h3 className="font-semibold text-lg mb-2">✉️ Twitter</h3>
//         <p className="text-gray-600">x.com/Shubham-Packers</p>
//       </div>

//     </div>

//   </div>

// </div>


//       <Footer />
//     </>
//   );
// };

// export default Contact;


import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { createLead } from "../api/leadApi";
import toast from "react-hot-toast";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit form
  const handleSubmit = async () => {
    const { name, phone, email, message } = form;

    // 🔴 Validation
    if (!name || !phone) {
      toast.error("Name and Phone are required");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      toast.error("Enter valid 10-digit phone number");
      return;
    }

    try {
      setLoading(true);

      await createLead({
        name,
        phone,
        email,
        from_location: "N/A",
        to_location: "N/A",
        message,
        from_page: "Contact Page"
      });

      toast.success("Message sent successfully!");

      // Reset form
      setForm({
        name: "",
        phone: "",
        email: "",
        message: "",
      });

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <div className="py-20 bg-gray-50 text-center">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-gray-600">
          Get in touch with us for your relocation needs
        </p>
      </div>

      {/* CONTACT SECTION */}
      <div className="py-20 px-16 bg-gray-100">
        <div className="grid md:grid-cols-2 gap-12">

          {/* FORM */}
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-6">Send a Message</h2>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full mb-4 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-black/20"
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full mb-4 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-black/20"
            />

            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full mb-4 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-black/20"
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows="4"
              className="w-full mb-4 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-black/20"
            />

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-black text-white px-6 py-3 rounded w-full hover:bg-gray-800 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>

          {/* INFO */}
          <div className="space-y-6">
            <div className="p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-md">
              <h3 className="font-semibold text-lg mb-2">📍 Address</h3>
              <p className="text-gray-600">Delhi, India</p>
            </div>

            <div className="p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-md">
              <h3 className="font-semibold text-lg mb-2">📞 Phone</h3>
              <p className="text-gray-600">+91 9876543210</p>
            </div>

            <div className="p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-md">
              <h3 className="font-semibold text-lg mb-2">✉️ Email</h3>
              <p className="text-gray-600">info@shubhampackers.com</p>
            </div>

            <div className="p-6 bg-white/80 backdrop-blur-md rounded-xl shadow-md">
              <h3 className="font-semibold text-lg mb-2">🐦 Twitter</h3>
              <p className="text-gray-600">x.com/Shubham-Packers</p>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;