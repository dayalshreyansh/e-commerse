import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext";

function Payment() {
  const { cart, getTotal } = useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState("");
  const navigate = useNavigate();

  const handlePayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }
    alert("Payment successful!");
    navigate("/thank-you");
  };

  return (
    <div className="py-10 px-4 md:px-10">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-10">
        {/* Payment Method */}
        <div className="w-full md:w-[65%]">
          <div className="text-white bg-[#003366] py-2 px-4 font-bold rounded-sm text-center mb-4">
            Payment Method
          </div>
          <div className="bg-white p-6 rounded-md shadow-sm border">
            <div className="mb-4 font-medium text-gray-700">Select a payment method:</div>
            <label className="flex items-center gap-2 mb-4 text-gray-800">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash on Delivery
            </label>
            <button
              onClick={handlePayment}
              className="w-full bg-[#003366] text-white font-semibold py-2 rounded hover:bg-[#002244] transition"
            >
              Pay ₹{getTotal().toFixed(2)}
            </button>
          </div>
        </div>

        {/* Price Details */}
        <div className="w-full md:w-[35%] min-w-[300px]">
          <div className="text-white bg-[#003366] py-2 px-4 font-bold rounded-sm text-center mb-4">
            Price Details
          </div>
          <div className="bg-white p-4 rounded-md shadow-sm border">
            <div className="text-gray-600 mb-4">
              {`Price (${cart.length} ${cart.length === 1 ? "item" : "items"})`}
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
