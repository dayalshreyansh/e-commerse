import React from "react";
import img from "../../assets/womenPage.jpg"

import CategoryComponents from "../../Components/CategoryComponents";
function Women() {
  return (
    <div>
      <div className="w-full h-[90vh] md:h-[90vh] lg:h-[90vh]">
        <img src={img} alt="" className="w-full h-full object-cover " />
        <div class="absolute inset-0 flex items-center justify-end lg:pr-[10%] md:pr-[10%] pr-[4%] pointer-events-none">
          <div className=" text-white font-serif">
            <div className="text-2sm sm:text-2xl  font-bold text-center">
              THE
            </div>
            <h1 class="text-3xl sm:text-5xl  md:text-7xl font-bold  px-4 py-2 text-center  ">
              URBAN EMBERS
            </h1>
            <div className="text-2sm sm:text-2xl font-bold text-center">
              Collection
            </div>
          </div>
        </div>
      </div>
      <CategoryComponents parentGroup={"women"}/>
    </div>
  );
}

export default Women;
