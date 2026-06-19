import React from "react";
import img from "../../assets/menpage.jpg";
import CategoryComponents from "../../Components/CategoryComponents";

function Men() {
  return (
    <div>
      <div className="relative w-full h-[90vh]">
        <img src={img} alt="Men Banner" className="w-full h-full object-cover" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>

        {/* Text content */}
        <div className="absolute inset-0 flex items-center justify-start lg:pl-[10%] md:pl-[8%] pl-[5%]">
          <div className="text-white font-serif text-left">
            <div className="text-lg sm:text-2xl font-bold tracking-widest">THE</div>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold leading-tight my-2">
              URBAN EMBERS
            </h1>
            <div className="text-lg sm:text-2xl font-bold tracking-widest">Collection</div>
          </div>
        </div>
      </div>

      {/* Category listing */}
      <CategoryComponents parentGroup="men" />
    </div>
  );
}

export default Men;
