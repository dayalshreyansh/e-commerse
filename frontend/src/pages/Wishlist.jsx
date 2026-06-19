import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
function Wishlist() {
  const { authToken } = useContext(AuthContext);
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    if (authToken) {
      fetchWishlist();
    }
  }, [authToken]);

  const fetchWishlist = async () => {
    try {
      const res = await fetch(
        "http://localhost:3001/ecommerceapi/auth/getWishList",
        {
          method: "GET",
          headers: {
            "auth-token": authToken,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();

      if (!data.success) {
        console.error("Error fetching wishlist:", data.message);
        return;
      }

      setWishlist(data.wishlist);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    }
  };
  const handleRemove = async (id) => {
    try {
      const delitem = await fetch(
        "http://localhost:3001/ecommerceapi/auth/delItemWishlist",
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

      const res = await delitem.json();
      if (!res.success) {
        console.error("Failed to remove item from wishlist");
        toast.error("Failed to remove item from wishlist")
        return;
      }

      setWishlist((prevWishlist) =>
        prevWishlist.filter((item) => item._id !== id)
      );
      toast.success("Removed Succesfully")
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
  };
  const handleAdd = async (id) => {
    try {
      navigate(`/shop/product/${id}`);
      handleRemove(id);
    } catch (error) {
      console.error("Error navigating to product:", error);
    }
  };

  return (
    <>
      {authToken ? (
        <div className="flex flex-col items-center min-h-[100vh]">
          <div className="relative flex flex-col items-center m-10">
            <span className="text-lg font-medium text-blue-600 transition-colors duration-300">
              Wishlist
            </span>
            <span className="absolute bottom-0 mt-1 h-1 w-20 bg-blue-600 rounded-full transition-all duration-300"></span>
          </div>

          <div className="flex flex-wrap justify-center min-h-[100vh]">
            {wishlist.length==0 && <div className="text-center text-xl text-gray-500 font-semibold mt-20">Wishlist Is Empty</div>}
            {wishlist.map((item) => {
              const discountedPrice = item.discount
                ? (item.price - (item.price * item.discount) / 100).toFixed(2)
                : item.price;

              return (
                <div
                  key={item._id}
                  className="h-[570px] w-[400px] flex flex-col m-5 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-transform duration-300 transform hover:scale-[1.03] bg-white"
                >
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
                            item.discount !== 0
                              ? "text-amber-500"
                              : "text-[#0c1a38]"
                          }`}
                        >
                          ₹{discountedPrice}
                        </span>
                      </div>
                    </a>
                    <button onClick={()=>{handleAdd(item._id)}} className="mt-2 w-full border text-[#0c1a38] hover:bg-[#0c1a38] hover:text-white border-[#0c1a38] px-4 py-2 rounded-md font-medium transition duration-300 flex items-center justify-center gap-3">
                      Add to Cart
                    </button>
                    <button
                      onClick={() => {
                        handleRemove(item._id);
                      }}
                      className="mt-2 w-full border border-[#0c1a38]  hover:bg-red-600 hover:text-white px-4 py-2 rounded-md font-medium transition duration-300 flex items-center justify-center gap-3"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="text-center text-xl text-gray-500 font-semibold mt-20 min-h-[100vh]">
          To Use Wishlist Login is required <br />
          <a href="/login" className="text-blue-600">
            Login
          </a>{" "}
          or{" "}
          <Link to="/register" className="text-blue-600">
            Register
          </Link>
        </div>
      )}
    </>
  );
}

export default Wishlist;
