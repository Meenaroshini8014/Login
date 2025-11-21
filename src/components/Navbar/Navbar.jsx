import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import assets from "../../assets/assets";
import { StoreContext } from "../../Context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menu, setMenu] = useState("menu");

  //  Access cart items from context
  const { cartItems } = useContext(StoreContext);

  //  Count total number of items in cart
  const cartCount = Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="sticky top-0 z-50 bg-white shadow-xl">
      <div className="flex justify-between items-center py-3 px-6 max-w-6xl mx-auto">
        
        {/*  Logo */}
        <Link to="/">
          <img src={assets.logo} alt="logo" className="w-28 h-14" />
        </Link>

        {/*  Desktop Menu */}
        <ul className="hidden md:flex items-center gap-12 text-gray-700 font-medium">
          <Link
            to="/"
            onClick={() => setMenu("home")}
            className="hover:underline cursor-pointer"
          >
            HOME
          </Link>
          <a
            href="#explore-menu"
            onClick={() => setMenu("menu")}
            className="hover:underline cursor-pointer"
          >
            MENU
          </a>
          <a
            href="#footer"
            onClick={() => setMenu("contact")}
            className="hover:underline cursor-pointer"
          >
            CONTACT US
          </a>
        </ul>

        {/*  Right Side Icons */}
        <div className="hidden md:flex items-center gap-4">
          <img
            src={assets.search}
            alt="search"
            className="w-7 h-7 cursor-pointer"
          />

          {/*  Basket with dynamic dot */}
          <div className="relative">
            <Link to="/Cart">
              <img
                src={assets.basket}
                alt="basket"
                className="w-8 h-8 cursor-pointer"
              />
            </Link>

            {/*  Red dot or item count */}
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold h-4 w-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>

          <button
            onClick={() => setShowLogin(true)}
            className="border border-black rounded-lg px-4 py-1 hover:bg-orange-600 hover:text-white transition-all"
          >
            Sign In
          </button>
        </div>

        {/*  Hamburger Icon (Mobile) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1"
        >
          <span className="w-6 h-[2px] bg-black"></span>
          <span className="w-6 h-[2px] bg-black"></span>
          <span className="w-6 h-[2px] bg-black"></span>
        </button>
      </div>

      {/* 📱 Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-100 flex flex-col items-center gap-4 py-4">
          <Link
            to="/"
            onClick={() => setMenu("home")}
            className="hover:text-orange-600 cursor-pointer"
          >
            HOME
          </Link>
          <a
            href="#explore-menu"
            onClick={() => setMenu("menu")}
            className="hover:text-orange-600 cursor-pointer"
          >
            MENU
          </a>
          <a
            href="#footer"
            onClick={() => setMenu("contact")}
            className="hover:text-orange-600 cursor-pointer"
          >
            CONTACT US
          </a>

          {/* Mobile Cart + Dot */}
          <div className="relative">
            <Link to="/Cart">
              <img
                src={assets.basket}
                alt="basket"
                className="w-6 h-6 cursor-pointer"
              />
            </Link>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 h-3 w-3 rounded-full"></span>
            )}
          </div>

          <button
            onClick={() => setShowLogin(true)}
            className="border border-black rounded-lg px-3 py-1 hover:bg-orange-600 hover:text-white"
          >
            Sign In
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
