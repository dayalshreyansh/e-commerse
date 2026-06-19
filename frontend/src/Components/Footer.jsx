import React from "react";

function Footer() {
  return (
    <>
      <div className="w-full bg-[#003366] h-[400px] flex flex-row gap-20 flex-wrap p-10 text-white">
        <div className="mr-[10vw] font-bold text-2xl tracking-widest mb-4">
          Ellora
          <p className="text-gray-400 font-normal text-sm mt-2">
            Timeless fashion, modern elegance.
          </p>
        </div>

        <div className="mt-2">
          <div className="font-semibold text-lg tracking-widest mb-2">Shop</div>
          <ul className="text-gray-400 space-y-1">
            <li className="hover:underline">Men</li>
            <li className="hover:underline">Women</li>
            <li className="hover:underline">Kids</li>
            <li className="hover:underline">Sale</li>
          </ul>
        </div>

        <div className="mt-2">
          <div className="font-semibold text-lg tracking-widest mb-2">
            Discover
          </div>
          <ul className="text-gray-400 space-y-1">
            <li className="hover:underline">New Arrivals</li>
            <li className="hover:underline">Sustainability</li>
            <li className="hover:underline">Blog</li>
            <li className="hover:underline">Gift Cards</li>
          </ul>
        </div>

        <div className="mt-2">
          <div className="font-semibold text-lg tracking-widest mb-2">
            Support
          </div>
          <ul className="text-gray-400 space-y-1">
            <li className="hover:underline">Contact Us</li>
            <li className="hover:underline">FAQs</li>
            <li className="hover:underline">Shipping & Returns</li>
            <li className="hover:underline">Order Status</li>
          </ul>
        </div>

        <div className="mt-2">
          <div className="font-semibold text-lg tracking-widest mb-2">
            Legal
          </div>
          <ul className="text-gray-400 space-y-1">
            <li className="hover:underline">Privacy Policy</li>
            <li className="hover:underline">Terms of Service</li>
            <li className="hover:underline">Cookie Policy</li>
          </ul>
        </div>

        <div className="mt-2">
          <div className="font-semibold text-lg tracking-widest mb-2">
            Get in Touch
          </div>
          <p className="text-gray-400 text-sm">Email: support@ellora.com</p>
          <p className="text-gray-400 text-sm">Phone: +91 9876543210</p>

          <div className="flex gap-2 mt-2">
            <span className="hover:underline cursor-pointer text-2xl">
              <i className="fa-brands fa-instagram"></i>
            </span>
            <span className="hover:underline cursor-pointer text-2xl ml-2">
              <i className="fa-brands fa-square-facebook"></i>
            </span>
            <span className="hover:underline cursor-pointer text-2xl ml-2">
              <i className="fa-brands fa-square-x-twitter"></i>
            </span>
          </div>
        </div>

        <div className="mt-2 max-w-[200px]">
          <div className="font-semibold text-lg tracking-widest mb-2">
            Newsletter
          </div>
          <input
            type="email"
            placeholder="Enter your email"
            className="p-1 text-white text-sm w-full mb-2 border-1"
          />
          <button className="bg-white text-[#003366] font-semibold px-3 py-1 rounded text-sm">
            Subscribe
          </button>
        </div>
      </div>

      <div className="w-full  bg-gray-800 text-center text-white p-2">
        <p>© 2025 Shreyansh Dayal. All rights reserved.</p>
        <p>Website design and content are the property of Shreyansh Dayal.</p>
        <p>
          All product images, names, and trademarks belong to their respective
          owners.
        </p>
      </div>
    </>
  );
}

export default Footer;
