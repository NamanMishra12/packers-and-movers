const Hero = () => {
    return (
        <div className="relative h-screen w-full">

            {/* Background Image */}
            <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d"
                alt="warehouse"
                className="absolute w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute w-full h-full bg-black/40"></div>

            {/* Content */}
            <div className="relative z-10 flex items-center justify-between h-full px-16">

                {/* LEFT SIDE TEXT */}
                <div className="text-white max-w-xl">
                    <h1 className="text-5xl font-bold mb-6 leading-tight">
                        Join 44,000+ small businesses that trust us to deliver.
                    </h1>

                    <p className="text-lg opacity-90">
                        B2C Express Parcel <br />
                        B2B Part Truck Load
                    </p>
                </div>

                {/* RIGHT SIDE CARD */}
                <div className="bg-white p-10 rounded-xl shadow-2xl w-[440px]">
                    <h2 className="text-2xl font-semibold mb-6">
                        Reliable Shipping Starts Here
                    </h2>

                    <input
                        type="text"
                        placeholder="Enter your email"
                        className="w-full mb-4 p-4 border rounded-md text-lg"
                    />

                    <input
                        type="password"
                        placeholder="Create password"
                        className="w-full mb-5 p-4 border rounded-md text-lg"
                    />

                    <button className="w-full bg-black text-white py-4 rounded-md text-lg font-medium">
                        Create Account
                    </button>

                    <p className="text-sm text-center mt-4 text-gray-500">
                        Already have an account? Login
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Hero;