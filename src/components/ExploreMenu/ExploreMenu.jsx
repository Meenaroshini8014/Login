import React from 'react'
import { menu_list } from '../../assets/assets'

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div id="explore-menu" className="max-w-[1200px] min-w-[320px] mx-auto flex flex-col px-4">
      <h1 className="font-poppins text-2xl md:text-3xl lg:text-4xl p-4 mb-2 font-extrabold text-center md:text-left">
        Explore Our Menu
      </h1>

      <p className="text-gray-600 text-center md:text-left text-sm md:text-base leading-relaxed px-2">
        Explore our delicious menu packed with fresh flavors and tasty choices. 
        Order your favorites and enjoy food made just for you. Cravings made simple, 
        flavors made fresh. Your favorite dishes, just a tap away.
      </p>

      <div className="flex gap-8 md:gap-10 items-center py-6 mt-4 overflow-x-auto scrollbar-hide scroll-smooth">
        {menu_list.map((item, index) => (
          <div
            key={index}
            onClick={() =>
  setCategory((prev) => (prev === item.menu_name ? "All" : item.menu_name))
}

            className="flex flex-col items-center flex-shrink-0"
          >
            <img
              src={item.menu_image}
              alt={item.menu_name}
              className={`w-[70px] sm:w-[90px] md:w-[100px] lg:w-[110px] h-[70px] sm:h-[90px] md:h-[100px] lg:h-[110px] 
              object-cover cursor-pointer rounded-full border-[4px] transition-all duration-300
              ${
                category === item.menu_name
                  ? "border-[tomato] scale-110"
                  : "border-transparent hover:scale-105"
              }`}
            />
            <p className="mt-3 text-[#747474] text-sm sm:text-base md:text-lg cursor-pointer">
              {item.menu_name}
            </p>
          </div>
        ))}
      </div>

      <hr className="border-gray-300 mt-4" />
    </div>
  )
}

export default ExploreMenu
