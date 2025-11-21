import React from 'react'
import assets from '../../assets/assets'

const Footer = () => {
  return (
    <footer className="bg-[#2b2b2b] text-white py-10 px-6">
      <div  id="footer"className="max-w-[1200px] min-w-[300px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {/* Left Section */}
        <div className="text-center sm:text-left">
          <img src={assets.logo} alt="Logo" className="w-24 mx-auto sm:mx-0 mb-4" />
          <p className="text-gray-400 text-sm leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
            when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </p>

          {/* Social Icons */}
          <div className="flex justify-center sm:justify-start gap-4 mt-5">
            <img src={assets.twitter_icon} alt="Twitter" />
            <img src={assets.facebook_icon} alt="Facebook"  />
            <img src={assets.linkedin_icon} alt="LinkedIn"  />
          </div>
        </div>

        {/* Middle Section */}
        <div className="text-center sm:text-left">
          <h2 className="text-lg font-semibold mb-3">COMPANY</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">About us</li>
            <li className="hover:text-white cursor-pointer">Delivery</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="text-center sm:text-left">
          <h2 className="text-lg font-semibold mb-3">GET IN TOUCH</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>+91 88772 7448</li>
            <li>contact@mamakitchen.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-[1200px] mx-auto mt-10">
        <hr className="border-gray-600 mb-4" />
        <p className="text-center text-gray-500 text-sm">
          © 2025 My Kitchen. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
