// Cart.js
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext";

function Cart() {
  const { cart, clearCart, removeFromCart, updateQuantity, getTotal } =
    useContext(CartContext);
  const navigate = useNavigate();

  const handleDelete = (id, size) => removeFromCart(id, size);
  const handleUpdateQty = (id, size, qty) => {
    if (qty === 0) return removeFromCart(id, size);
    updateQuantity(id, size, qty);
  };

  return (
    <div className="py-10 px-4 md:px-10 bg-white min-h-screen">
      <div className="flex flex-col lg:flex-row max-w-[1200px] mx-auto gap-10">
        <div className="w-full lg:w-[65%]">
          <div className="text-white bg-[#003366] py-2 px-4 font-bold rounded-sm text-center mb-4">
            Your Cart
          </div>

          {cart.length === 0 ? (
            <div className="h-[200px] flex items-center justify-center text-lg text-gray-500 border rounded shadow-inner">
              Your cart is empty.
            </div>
          ) : (
            cart.map((e) => (
              <div
                key={e.id + e.size}
                className="p-6 border border-gray-200 rounded-md shadow-sm bg-white mb-4"
              >
                <div className="flex gap-4">
                  <div className="w-[160px] flex-shrink-0">
                    <img
                      src={e.product.image}
                      alt={e.product.name}
                      className="w-full h-full object-contain p-4"
                    />
                  </div>

                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="text-lg font-medium text-gray-900">
                        {e.product.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {e.product.brand}
                      </div>
                      <div className="mt-2 text-sm">
                        Size:{" "}
                        <span className="uppercase font-semibold">
                          {e.size}
                        </span>
                      </div>
                      <div className="mt-1 text-sm">
                        {e.product.discount !== 0 && (
                          <strike className="text-gray-400 mr-2">
                            ₹{e.product.price}
                          </strike>
                        )}
                        <span className="text-amber-600 font-semibold">
                          ₹
                          {(
                            e.product.price -
                            (e.product.price * e.product.discount) / 100
                          ).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center gap-2 text-sm">
                        Qty:
                        <button
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded"
                          onClick={() =>
                            handleUpdateQty(e.id, e.size, e.quantity - 1)
                          }
                        >
                          −
                        </button>
                        <span className="px-2">{e.quantity}</span>
                        <button
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded"
                          onClick={() =>
                            handleUpdateQty(e.id, e.size, e.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="text-gray-400 hover:text-red-500 transition"
                        onClick={() => handleDelete(e.id, e.size)}
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}

          {cart.length > 0 && (
            <button
              className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded transition"
              onClick={() =>
                window.confirm("Are you sure you want to clear the cart?") &&
                clearCart()
              }
            >
              Clear Cart
            </button>
          )}
        </div>

        <div className="w-full lg:w-[35%] min-w-[300px]">
          <div className="text-white bg-[#003366] py-2 px-4 font-bold rounded-sm text-center mb-4">
            Price Details
          </div>

          <div className="bg-white p-5 rounded-md shadow-sm border">
            <div className="text-gray-700 text-base mb-4">
              ({cart.length} {cart.length === 1 ? "item" : "items"})
            </div>

            {cart.map((e) => (
              <div
                key={e.id + e.size}
                className="grid grid-cols-3 gap-2 text-[15px] py-3 border-b"
              >
                <div>
                  <div className="font-medium text-gray-800 text-base">
                    {e.product.name}
                  </div>
                  <div className="uppercase text-sm text-gray-500">
                    {e.size}
                  </div>
                </div>
                <div className="text-center font-medium">× {e.quantity}</div>
                <div className="text-right space-y-1">
                  <div className="text-gray-700 text-[15px]">
                    ₹{(e.product.price * e.quantity).toFixed(2)}
                  </div>
                  <div className="text-red-500 text-sm">
                    −₹
                    {(
                      (e.product.price * e.product.discount * e.quantity) /
                      100
                    ).toFixed(2)}
                  </div>
                  <div className="font-semibold text-gray-800 text-base">
                    ₹
                    {(
                      (e.product.price -
                        (e.product.price * e.product.discount) / 100) *
                      e.quantity
                    ).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between font-bold text-base  pt-4 mt-4">
              <span>Total</span>
              <span>₹{getTotal().toFixed(2)}</span>
            </div>

            <button
              onClick={() => navigate("/checkout/address")}
              className="w-full mt-5 bg-[#003366] text-white font-semibold py-3 rounded hover:bg-[#002244] transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
