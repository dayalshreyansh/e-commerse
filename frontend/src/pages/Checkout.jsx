import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

export default function Checkout() {
  const [state, setState] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("cart")) setState("Cart");
    else if (location.pathname.includes("address")) setState("Address");
    else if (location.pathname.includes("payment")) setState("Payment");
  }, [location.pathname]);

  const steps = ["Cart", "Address", "Payment"];

  return (
    <div className="w-full">
      <div className="flex justify-center items-center gap-6 mt-10 mb-6">
        {steps.map((step, index) => (
          <React.Fragment key={step}>
            <div className="relative flex flex-col items-center">
              <span
                className={`text-lg font-medium transition-colors duration-300 ${
                  state === step ? "text-blue-600" : "text-gray-500"
                }`}
              >
                {step}
              </span>
              {state === step && (
                <span className="absolute bottom-[-6px] h-1 w-10 bg-blue-600 rounded-full transition-all duration-300"></span>
              )}
            </div>
            {index !== steps.length - 1 && (
              <div className="h-[2px] w-[60px] bg-gray-300 dotted-line"></div>
            )}
          </React.Fragment>
        ))}
      </div>

      <Outlet />
    </div>
  );
}
