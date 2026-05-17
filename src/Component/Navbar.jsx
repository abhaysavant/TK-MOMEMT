import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar absolute top-0 left-0 w-full z-50">
      <div className="flex items-center justify-between px-10 py-4 text-white">
        
        {/* Logo */}
        <div className="text-2xl font-serif tracking-wide">
          Knots<span className="text-sm">by</span>AMP
        </div>

        {/* Menu */}
        <ul className="flex gap-8 text-sm font-light tracking-wide">
          <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">Wedding Stories</li>
          <li className="hover:text-gray-300 cursor-pointer">Wedding Films</li>
          <li className="hover:text-gray-300 cursor-pointer">Couple Shoot</li>
          <li className="hover:text-gray-300 cursor-pointer">About</li>
          <li className="hover:text-gray-300 cursor-pointer">Testimonials</li>
          <li className="hover:text-gray-300 cursor-pointer">Contact</li>
          <li className="hover:text-gray-300 cursor-pointer">FAQ</li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;