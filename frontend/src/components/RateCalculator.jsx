// import { useState } from "react";

// const RateCalculator = () => {
//   const [open, setOpen] = useState(false);
//   const [form, setForm] = useState({
//     from: "",
//     to: "",
//     weight: "",
//   });
//   const [price, setPrice] = useState(null);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const calculate = () => {
//     // 👉 Simple dummy logic
//     const base = 500;
//     const perKm = 10;
//     const weightFactor = form.weight * 2;

//     const estimate = base + perKm * 20 + weightFactor;

//     setPrice(estimate);
//   };

//   return (
//     <>
//       {/* SECTION */}
//       <div className="bg-black text-white py-20 text-center">
//         <p className="text-gray-400 mb-3">Confused about costs?</p>

//         <h2 className="text-4xl font-bold mb-4">
//           Rate Calculator
//         </h2>

//         <p className="text-gray-400 mb-8">
//           Get an instant estimate for your move.
//         </p>

//         <button
//           onClick={() => setOpen(true)}
//           className="bg-white text-black px-8 py-3 rounded font-medium"
//         >
//           Get Estimate
//         </button>
//       </div>

//       {/* MODAL */}
//       {open && (
//         <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
//           <div className="bg-white p-8 rounded-xl w-[400px] relative">

//             {/* Close Button */}
//             <button
//               onClick={() => setOpen(false)}
//               className="absolute top-3 right-4 text-xl"
//             >
//               ✕
//             </button>

//             <h2 className="text-2xl font-bold mb-6 text-center">
//               Calculate Estimate
//             </h2>

//             {/* FORM */}
//             <input
//               name="from"
//               placeholder="From Location"
//               onChange={handleChange}
//               className="w-full mb-3 p-3 border rounded"
//             />

//             <input
//               name="to"
//               placeholder="To Location"
//               onChange={handleChange}
//               className="w-full mb-3 p-3 border rounded"
//             />

//             <input
//               name="weight"
//               placeholder="Weight (kg)"
//               type="number"
//               onChange={handleChange}
//               className="w-full mb-4 p-3 border rounded"
//             />

//             <button
//               onClick={calculate}
//               className="w-full bg-black text-white py-3 rounded"
//             >
//               Calculate
//             </button>

//             {/* RESULT */}
//             {price && (
//               <p className="mt-4 text-center text-lg font-semibold text-green-600">
//                 Estimated Cost: ₹{price}
//               </p>
//             )}

//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default RateCalculator;


import { useState } from "react";
import { saveRateQuery } from "../api/leadApi";
import toast from "react-hot-toast";

const RateCalculator = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    from: "",
    to: "",
    weight: "",
  });
  const [price, setPrice] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Calculate + Log
  const calculate = () => {
    const { from, to, weight } = form;

    // 🔴 Validation
    if (!from || !to || !weight) {
      toast.error("Please fill all fields");
      return;
    }

    if (weight <= 0) {
      toast.error("Weight must be greater than 0");
      return;
    }

    // 👉 Dummy logic (you can improve later)
    const base = 500;
    const perKm = 10;
    const weightFactor = Number(weight) * 2;

    const estimate = base + perKm * 20 + weightFactor;

    setPrice(estimate);

    // 🔥 LOG QUERY (non-blocking)
    saveRateQuery({
      from_location: from.trim(),
      to_location: to.trim(),
      estimated_price: estimate,
    }).catch((err) => {
      console.error("Logging failed:", err);
    });
  };

  return (
    <>
      {/* SECTION */}
      <div className="bg-black text-white py-20 text-center">
        <p className="text-gray-400 mb-3">Confused about costs?</p>

        <h2 className="text-4xl font-bold mb-4">
          Rate Calculator
        </h2>

        <p className="text-gray-400 mb-8">
          Get an instant estimate for your move.
        </p>

        <button
          onClick={() => setOpen(true)}
          className="bg-white text-black px-8 py-3 rounded font-medium"
        >
          Get Estimate
        </button>
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-xl w-[400px] relative">

            {/* Close Button */}
            <button
              onClick={() => {
                setOpen(false);
                setPrice(null);
              }}
              className="absolute top-3 right-4 text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center">
              Calculate Estimate
            </h2>

            {/* FORM */}
            <input
              name="from"
              value={form.from}
              placeholder="From Location"
              onChange={handleChange}
              className="w-full mb-3 p-3 border rounded"
            />

            <input
              name="to"
              value={form.to}
              placeholder="To Location"
              onChange={handleChange}
              className="w-full mb-3 p-3 border rounded"
            />

            <input
              name="weight"
              value={form.weight}
              placeholder="Weight (kg)"
              type="number"
              onChange={handleChange}
              className="w-full mb-4 p-3 border rounded"
            />

            <button
              onClick={calculate}
              className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition"
            >
              Calculate
            </button>

            {/* RESULT */}
            {price && (
              <p className="mt-4 text-center text-lg font-semibold text-green-600">
                Estimated Cost: ₹{price}
              </p>
            )}

          </div>
        </div>
      )}
    </>
  );
};

export default RateCalculator;