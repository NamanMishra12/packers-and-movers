import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-black text-white py-16 px-10">

            <div className="grid md:grid-cols-4 gap-10">

                {/* COMPANY */}
                <div>
                    <h2 className="text-xl font-bold mb-4">
                        Shubham Packers & Movers
                    </h2>
                    <p className="text-gray-400">
                        Safe, reliable and affordable relocation services across India.
                    </p>
                </div>

                {/* SERVICES */}
                <div>
                    <h3 className="font-semibold mb-4">Services</h3>
                    <ul className="space-y-2 text-gray-400">
                        <li>House Shifting</li>
                        <li>Office Relocation</li>
                        <li>Car Transport</li>
                        <li>Packing & Unpacking</li>
                    </ul>
                </div>

                {/* QUICK LINKS */}
                <ul className="space-y-2 text-gray-400">
                    <li className="cursor-pointer">
                        <Link to="/" className="hover:text-white transition">
                            Home
                        </Link>
                    </li>
                    <li className="cursor-pointer">
                        <Link to="/about" className="hover:text-white transition">
                            About
                        </Link>
                    </li>
                    <li className="cursor-pointer">
                        <Link to="/services" className="hover:text-white transition">
                            Services
                        </Link>
                    </li>
                    <li className="cursor-pointer">
                        <Link to="/contact" className="hover:text-white transition">
                            Contact
                        </Link>
                    </li>
                </ul>

                {/* CONTACT */}
                <div>
                    <h3 className="font-semibold mb-4">Contact</h3>
                    <p className="text-gray-400">📞 +91 9876543210</p>
                    <p className="text-gray-400">📍 Delhi, India</p>
                    <p className="text-gray-400">✉️ info@shubhampackers.com</p>
                </div>

            </div>

            {/* Bottom */}
            <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
                © 2026 Shubham Packers & Movers. All rights reserved.
            </div>

        </footer>
    );
};

export default Footer;