import React from "react";
import { useNavigate } from "react-router-dom";

function CategoryCard({ img, category, slug }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/shop/${slug}`);
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer transition-transform duration-300 hover:scale-[1.03]"
    >
      <div className="h-[350px] w-[300px] shadow-md hover:shadow-xl m-3 flex flex-col items-center overflow-hidden bg-white rounded-lg border border-gray-100">
        <div className="h-[85%] w-full overflow-hidden">
          <img
            src={img}
            alt={category}
            className="h-full w-full object-cover transform transition-transform duration-300 hover:scale-105"
          />
        </div>
        <div className="font-serif font-semibold p-3 text-lg text-gray-800 tracking-wide text-center uppercase">
          {category}
        </div>
      </div>
    </div>
  );
}

export default CategoryCard;
