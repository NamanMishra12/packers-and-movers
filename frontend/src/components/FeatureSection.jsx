import { useState, useEffect } from "react";

import img1 from "../assets/images/dashboard1.png";
import img2 from "../assets/images/dashboard2.png";
import img3 from "../assets/images/dashboard3.png";
import img4 from "../assets/images/dashboard4.png";
import img5 from "../assets/images/dashboard5.png";

const FeatureSection = () => {
    const features = [
        { title: "Connect online sales channels", image: img1 },
        { title: "Create and process orders in bulk", image: img2 },
        { title: "NDR Management", image: img3 },
        { title: "Simple and fast claims process", image: img4 },
        { title: "Dedicated support", image: img5 },
    ];

    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // ✅ Auto change logic
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % features.length);
        }, 3000); // 3 sec

        return () => clearInterval(interval);
    }, [isPaused]);

    return (
        <div className="bg-gray-100 py-20 px-10 text-center">

            {/* Heading */}
            <h2 className="text-4xl font-bold mb-4">
                <span className="text-red-500">ONE</span> unified platform for all your shipping needs
            </h2>

            {/* Content */}
            <div
                className="grid md:grid-cols-2 gap-10 items-center mt-10"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >

                {/* LEFT IMAGE */}
                <div className="flex justify-center">
                    <img
                        key={activeIndex}
                        src={features[activeIndex].image}
                        alt="dashboard"
                        className="rounded-xl shadow-xl w-[500px] opacity-0 animate-fadeIn"
                    />
                </div>

                {/* RIGHT LIST */}
                <div className="text-left space-y-6">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className="flex items-center gap-4 cursor-pointer"
                        >
                            {/* Tick */}
                            <div
                                className={`w-8 h-8 flex items-center justify-center rounded-full ${activeIndex === index
                                        ? "bg-green-500 text-white"
                                        : "bg-black text-white"
                                    }`}
                            >
                                ✓
                            </div>

                            {/* Text */}
                            <p
                                className={`text-lg ${activeIndex === index
                                        ? "text-green-600 font-semibold"
                                        : "text-gray-700"
                                    }`}
                            >
                                {item.title}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default FeatureSection;