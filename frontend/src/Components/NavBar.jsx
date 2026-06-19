import React, { useState, useContext, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import FilterContext from "../context/FilterContext";
import AuthContext from "../context/AuthContext";

function NavBar() {
  const [searchText, setSearchText] = useState("");
  const { clearFilter } = useContext(FilterContext);
  const { profile, logout,authToken } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const handleOnChange = (e) => {
    setSearchText(e.target.value);
  };
  
  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Top Banner */}
      <div className="w-full h-10 bg-[#003366] flex items-center justify-center text-white text-[11px] text-center px-2">
        Free Shipping & Returns For Members&nbsp;
        <Link
          to="/register"
          className="underline hover:text-amber-300 transition"
        >
          Become Member
        </Link>
      </div>

      {/* Main Nav */}
      <div className="w-full h-20 shadow-sm flex items-center justify-between px-4 md:px-10 bg-white sticky top-0 z-50">
        {/* Logo */}
        <div className="font-bold text-xl md:text-2xl text-[#003366] tracking-wider">
          <Link to="/">Ellora</Link>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-800 ml-6">
          {["MEN", "WOMEN", "KIDS", "DISCOVER"].map((label, i) => (
            <Link
              key={i}
              to={
                label === "MEN"
                  ? "/shop/men"
                  : label === "WOMEN"
                  ? "/shop/women"
                  : "#"
              }
              className="relative group hover:text-[#003366] transition"
            >
              {label}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#003366] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
          <span className="text-amber-500 hover:underline cursor-pointer transition">
            SALE
          </span>
        </div>

        {/* Right Side - Search + Icons */}
        <div className="flex items-center gap-5 ml-auto">
          {/* Search Box */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              value={searchText}
              onChange={handleOnChange}
              className="w-[140px] sm:w-[180px] lg:w-[230px] px-3 py-1.5 rounded-md border border-[#003366] shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#003366]"
            />
            <Link
              to={`/shop?search=${searchText}`}
              onClick={clearFilter}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#003366] hover:text-black"
            >
              <i className="fa-solid fa-magnifying-glass text-sm"></i>
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 text-lg text-[#003366]">
            {/* User Dropdown */}
            <div
              className="relative group"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="hover:text-black transition-colors duration-200 focus:outline-none"
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
              >
                <i className="fa-solid fa-user text-xl"></i>
              </button>

              <div
                className={`absolute right-0 mt-2 w-52 bg-white border rounded shadow-lg z-50 transition-all duration-200 ${
                  dropdownOpen ? "opacity-100 visible" : "opacity-0 invisible"
                }`}
              >
                <ul className="py-2 text-sm text-gray-700">
                  {/* Header */}
                  <li className="px-4 py-2 hover:bg-gray-100">
                    <div className="font-semibold">
                      {profile?.name || "Guest"}
                    </div>
                    <div className="text-xs text-gray-500">
                      {profile?.name ? (
                        profile.email
                      ) : (
                        <>
                          Not Logged In{" "}
                          <Link
                            to="/login"
                            className="text-blue-600 hover:underline ml-1"
                            onClick={() => setDropdownOpen(false)}
                          >
                            Login
                          </Link>
                        </>
                      )}
                    </div>
                  </li>
                  <hr className="my-1" />

                  {/* Logged-in Links */}
                  {profile?.name && (
                    <>
                      <li>
                        <Link
                          to="/settings"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setDropdownOpen(false)}
                        >
                          Settings
                        </Link>
                      </li>
                      <li>
                        <button
                          onClick={() => {
                            logout();
                            setDropdownOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-gray-100"
                        >
                          Logout
                        </button>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <Link to="/wishlist" className="hover:text-red-500 transition">
              <i className="fa-solid fa-heart"></i>
            </Link>
            <Link to="/checkout/cart" className="hover:text-black transition">
              <i className="fa-solid fa-bag-shopping"></i>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default NavBar;
