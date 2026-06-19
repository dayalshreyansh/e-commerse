import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import img1 from "../assets/image1.jpg";
import maleModel from "../assets/mohamad-khosravi-RinR0ItYKWY-unsplash.jpg";
import femaleModel from "../assets/pexels-godisable-jacob-226636-952629.jpg";
import Card from "../Components/Card";

function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "http://localhost:3001/ecommerceapi/product/get?isFeatured=true&limit=12"
        );
        const data = await res.json();
        if (!data.success) {
          console.log(data.error);
          return;
        }
        setFeatured(data.products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <div className="w-full h-[90vh] relative">
        {/* Background Image */}
        <img
          src={img1}
          alt="Ellora Hero"
          className="w-full h-full object-cover"
        />

        {/* Overlay Text Container */}
        <div className="absolute inset-0 flex items-center justify-center md:justify-end px-4 md:px-[8%] pointer-events-none">
          <div className="bg-black/70 text-white font-serif px-10 py-8 sm:px-12 sm:py-10 rounded-xl shadow-2xl backdrop-blur-md max-w-[90%] sm:max-w-[70%] lg:max-w-[40%] text-center">
            {/* Brand Title */}
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-widest drop-shadow-xl">
              Ellora
            </h1>

            {/* Tagline */}
            <p className="text-base sm:text-2xl mt-4 font-light tracking-wider">
              Wear the Art of Elegance
            </p>

            
          </div>
        </div>
      </div>

      {/* Men Section */}
      <div className="w-full flex flex-row my-5 items-center bg-[#0c1a38] h-[90vh]">
        <img
          src={maleModel}
          className="h-full w-[100%] sm:w-[50%] object-cover"
          alt=""
        />
        <div className="sm:hidden absolute w-full flex items-center justify-center px-4">
          <div className="bg-black/50 text-white font-serif flex flex-col items-center p-6 w-full max-w-[90%]">
            <div className="text-3xl font-bold text-center leading-tight mb-2">
              Built for Him.
            </div>
            <h1 className="text-3xl font-bold text-center leading-tight mb-4">
              Designed to Stand Out.
            </h1>
            <Link to="shop/men">
              <button className="hover:cursor-pointer group px-6 py-2 border border-white text-white hover:bg-white hover:text-[#0c1a38] transition duration-300 tracking-wide rounded-full shadow-md">
                SHOP MENS
                <span className="ml-2 group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </button>
            </Link>
          </div>
        </div>

        <div className="hidden text-white sm:flex flex-col justify-center items-start px-10 md:px-16 lg:px-24">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif leading-tight mb-4 drop-shadow-sm">
            Built for Him. <br />
            Designed to Stand Out.
          </h1>
          <p className="text-lg text-gray-300 mb-6 max-w-md leading-relaxed">
            Explore timeless classics, tailored essentials, and bold statements
            curated for modern men.
          </p>
          <Link to="shop/men">
            <button className="hover:cursor-pointer group px-6 py-2 border border-white text-white hover:bg-white hover:text-[#0c1a38] transition duration-300 tracking-wide rounded-full shadow-md">
              SHOP MENS
              <span className="ml-2 group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </button>
          </Link>
        </div>
      </div>

      {/* Women Section */}
      <div className="w-full flex flex-row-reverse my-5 items-center bg-[#0c1a38] h-[90vh]">
        <img
          src={femaleModel}
          className="h-full w-[100%] sm:w-[50%] object-cover"
          alt=""
        />
        <div className="sm:hidden absolute w-full flex items-center justify-center px-4">
          <div className="bg-black/50 text-white font-serif flex flex-col items-center p-6 w-full max-w-[90%]">
            <div className="text-3xl font-bold text-center leading-tight mb-2">
              Defined by Grace.
            </div>
            <h1 className="text-3xl font-bold text-center leading-tight mb-4">
              Designed for Her.
            </h1>
            <Link to="/shop/women">
              <button className="hover:cursor-pointer group px-6 py-2 border border-white text-white hover:bg-white hover:text-[#0c1a38] transition duration-300 tracking-wide rounded-full shadow-md">
                SHOP WOMEN
                <span className="ml-2 group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </button>
            </Link>
          </div>
        </div>
        <div className="hidden text-white sm:flex flex-col justify-center items-start px-10 md:px-16 lg:px-24">
          <h1 className="text-4xl sm:text-5xl font-bold font-serif leading-tight mb-4 drop-shadow-sm">
            Defined by Grace. <br />
            Designed for Her.
          </h1>
          <p className="text-lg text-gray-300 mb-6 max-w-md leading-relaxed">
            Explore timeless classics, tailored essentials, and bold statements
            curated for modern women.
          </p>
          <Link to="/shop/women">
            <button className="hover:cursor-pointer group px-6 py-2 border border-white text-white hover:bg-white hover:text-[#0c1a38] transition duration-300 tracking-wide rounded-full shadow-md">
              SHOP WOMEN
              <span className="ml-2 group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </button>
          </Link>
        </div>
      </div>

      {/* Featured Section */}
      <div className="w-[95vw] mx-auto">
        <div className="text-4xl md:text-5xl mb-10 font-bold font-serif text-center text-[#0c1a38] underline underline-offset-4 decoration-2">
          Featured
        </div>
        <div className="flex flex-wrap justify-center gap-6 px-4">
          {featured && featured.map((e) => <Card item={e} key={e._id} />)}
        </div>
      </div>
    </>
  );
}

export default Home;
