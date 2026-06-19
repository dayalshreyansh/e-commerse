import React from "react";
import { toast } from 'react-toastify';
function Card({ item }) {
  const discountedPrice = (
    item.price -
    (item.price * item.discount) / 100
  ).toFixed(2);
  const authToken = localStorage.getItem("authToken");
  const handelWishlist = async (id) => {
    const addWishlist = await fetch(
      "http://localhost:3001/ecommerceapi/auth/addToWishList",
      {
        method: "POST",
        headers: {
          "auth-token": authToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: id,
        }),
      }
    );
    const data=await addWishlist.json();
    if(data.success){
          toast.success("Added to Wishlist!");
        }else{
          toast.error("Something went wrong")
        }
  };
  return (
    <div className="h-[570px] w-[400px] flex flex-col m-5 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-transform duration-300 transform hover:scale-[1.03] bg-white">
      <a
        href={`/shop/product/${item._id}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-[410px] overflow-hidden"
      >
        <img
          src={item.images[0].url}
          alt={item.name}
          className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
        />
      </a>

      <div className="px-4 py-3 flex flex-col justify-between flex-grow">
        <a
          href={`/shop/product/${item._id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <div className="font-playfair font-semibold text-2xl text-[#0c1a38] leading-tight hover:underline">
            {item.name}
          </div>
          <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
            <span>{item.brand}</span>
            <span className="h-1 w-1 bg-gray-400 rounded-full"></span>
            <span className="capitalize">{item.parentGroup}</span>
          </div>
          <div className="my-2 text-lg font-medium">
            {item.discount !== 0 && (
              <span className="line-through text-gray-400 mr-2">
                ₹{item.price}
              </span>
            )}
            <span
              className={`${
                item.discount !== 0 ? "text-amber-500" : "text-[#0c1a38]"
              }`}
            >
              ₹{discountedPrice}
            </span>
          </div>
        </a>

        <div className="relative group w-full">
          <button
            onClick={() => handelWishlist(item._id)}
            disabled={!authToken}
            className={`mt-2 w-full border border-[#0c1a38] px-4 py-2 rounded-md font-medium transition duration-300 flex items-center justify-center gap-3
      ${
        authToken
          ? "text-[#0c1a38] hover:bg-[#0c1a38] hover:text-white"
          : "bg-gray-200 text-gray-400 cursor-not-allowed"
      }`}
          >
            Wishlist <i className="fa-solid fa-heart"></i>
          </button>

          {!authToken && (
            <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 bg-black text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              To Use Wishlist Login is required
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Card;
