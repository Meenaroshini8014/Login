import React from 'react'
import assets from "../../assets/assets";

const Header = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto h-[300px] sm:h-[400px] md:h-[550px] lg:h-[600px] rounded-2xl overflow-hidden">

      {/* Background Image */}
      <img
        src={assets.header}
        alt="header"
        className="w-full h-full object-cover"
      />

      {/* Overlay Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold animate-pulse text-white drop-shadow-lg">
          Order your food here
        </h1>
        <p className="text-base sm:text-lg md:text-2xl text-gray-200 mt-4">
          Delicious recipes, made with love ❤
        </p>
        <button className="bg-white text-black font-medium rounded-lg px-6 py-2 mt-6 hover:bg-orange-600 hover:text-white transition-all">
          View Menu
        </button>
      </div>

    </div>
  )
}

export default Header;
