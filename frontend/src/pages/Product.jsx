import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CartContext from "../context/CartContext";
import { toast } from "react-toastify";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [size, setSize] = useState();
  const { addToCart } = useContext(CartContext);
  const handleSizeClick = (Size) => {
    setSize(Size);
  };
  const handleAddCart = () => {
    if (product && product._id) {
      if (!size) {
        toast.error("Select Size");
      } else {
        addToCart(product, size);
        toast.success("Added to Cart!");
        console.log("Added to cart:", product.name);
      }
    } else {
      console.warn("Product is not ready");
    }
  };
  useEffect(() => {
    fetchProduct();
  }, [id]);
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
    const data = await addWishlist.json();
    if (data.success) {
      toast.success("Added to Wishlist!");
    } else {
      toast.error("Something went wrong");
    }
  };
  const fetchProduct = async () => {
    try {
      const res = await fetch(
        `http://localhost:3001/ecommerceapi/product/getById/${id}`
      );
      const data = await res.json();
      if (!data.success) {
        console.error("Error fetching product");
        return;
      }
      setProduct(data.product);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  return (
    <div className="flex flex-row w-[80vw] mx-auto mt-10 gap-10 mb-20">
      <div className="w-[50%] flex justify-end">
        {product.images && product.images[0] && (
          <img
            src={product.images[0].url}
            alt={product.name}
            className="h-[80vh] object-contain rounded-lg shadow-md"
          />
        )}
      </div>

      <div className="w-[50%] flex flex-col gap-5">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span className="uppercase tracking-wide font-medium">
            {product.brand}
          </span>
          <span className="h-1 w-1 bg-gray-400 rounded-full"></span>
          <span className="capitalize">{product.parentGroup}</span>
        </div>

        <div className="text-3xl font-bold font-playfair leading-tight">
          {product.name}
        </div>

        <div className="text-xl">
          ₹{" "}
          {product.discount !== 0 ? (
            <span className="text-amber-500 font-semibold text-2xl">
              {(
                product.price -
                (product.price * product.discount) / 100
              ).toFixed(2)}
            </span>
          ) : (
            <span className="text-2xl font-semibold">{product.price}</span>
          )}
          {product.discount !== 0 && (
            <span className="ml-4 text-gray-500 text-base">
              MRP <strike>₹{product.price}</strike>
            </span>
          )}
          <div className="text-gray-900 opacity-75">inclusive of all taxes</div>
        </div>

        <div>
          <div className="text-lg font-semibold font-playfair mb-2 uppercase tracking-wide">
            Select Size
          </div>
          <div className="flex flex-wrap gap-4">
            {product.variants &&
              product.variants.map((e, idx) => (
                <div
                  onClick={() => {
                    handleSizeClick(e.size);
                  }}
                  key={idx}
                  className={`flex uppercase text-center border border-gray-500 justify-center items-center w-[100px] h-[50px] rounded-md font-medium hover:bg-gray-100 cursor-pointer ${
                    size == e.size && "bg-cyan-50"
                  }`}
                >
                  {e.size}
                </div>
              ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 mt-2">
          <button
            onClick={handleAddCart}
            className="border border-black px-4 py-2 rounded-md font-semibold hover:bg-black hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
          >
            Add To Cart <i className="fa-solid fa-bag-shopping fa-lg" />
          </button>
          <div className="relative group w-full">
            <button
             onClick={() => handelWishlist(product._id)}

              disabled={!authToken}
              className={`border border-black px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-3 w-full
      ${!authToken ? "bg-gray-200 text-gray-400 cursor-not-allowed" : ""}
    `}
            >
              Wishlist <i className="fa-solid fa-heart fa-lg" />
            </button>

            {!authToken && (
              <div className="absolute top-[-32px] left-1/2 -translate-x-1/2 bg-black text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                Login to add to wishlist
              </div>
            )}
          </div>
        </div>

        {product.description && (
          <>
            <div className="text-xl font-semibold font-playfair mt-8 mb-2">
              Description
            </div>
            <div className="text-gray-700 leading-relaxed text-justify">
              {product.description}
            </div>
          </>
        )}
        <div>
          <div className="text-xl font-semibold font-playfair mt-8 mb-2">
            Delivery & Returns
          </div>
          <div className="text-gray-700 leading-relaxed text-justify">
            All purchases are subject to delivery fees.
            <br />
            Standard delivery 4–9 business days <br />
            Orders are processed and delivered Monday–Friday (excluding public
            holidays) <br />
            Members enjoy free returns.
          </div>
        </div>
      </div>
    </div>
  );
}
