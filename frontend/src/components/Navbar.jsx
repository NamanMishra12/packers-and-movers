import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black text-white px-10 py-4 flex justify-between">
      <h1 className="font-bold text-lg">Shubham Packers</h1>

      <div className="space-x-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/services">Services</Link>
      </div>
    </nav>
  );
};

export default Navbar;