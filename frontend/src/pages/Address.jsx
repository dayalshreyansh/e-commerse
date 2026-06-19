import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext";
import AddressContext from "../context/AddressContext";
import { Country, State, City } from "country-state-city";
import { toast } from "react-toastify";
function Address() {
  const { cart, getTotal } = useContext(CartContext);
  const { address, setAddress } = useContext(AddressContext);
  const isAddressSaved = address && address.firstName && address.mobile;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    houseNo: "",
    addressLine1: "",
    addressLine2: "",
    landmark: "",
    country: "",
    state: "",
    city: "",
    pincode: "",
    mobile: "",
  });

  const countries = Country.getAllCountries();
  const states = formData.country
    ? State.getStatesOfCountry(formData.country)
    : [];
  const cities = formData.state
    ? City.getCitiesOfState(formData.country, formData.state)
    : [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();
    setAddress(formData);
    alert("Address saved!");
  };

  return (
    <div className="py-10 px-4 md:px-10">
      <div className="flex flex-col md:flex-row max-w-[1200px] mx-auto gap-10">
        <div className="w-full md:w-[65%]">
          <div className="text-white bg-[#003366] py-2 px-4 font-bold rounded-sm text-center mb-4">
            Delivery Address
          </div>

          {isAddressSaved ? (
            <div className="p-6 border border-gray-200 rounded-md shadow-sm bg-white">
              <h3 className="text-lg font-semibold text-[#003366] mb-4">
                Saved Address
              </h3>
              <div className="space-y-2 text-gray-700 leading-relaxed text-sm">
                <div>
                  <strong>Name:</strong> {address.firstName} {address.lastName}
                </div>
                <div>
                  <strong>Email:</strong> {address.email}
                </div>
                <div>
                  <strong>Phone:</strong> {address.mobile}
                </div>
                <div>
                  <strong>Address:</strong>
                  <br />
                  {address.houseNo}, {address.addressLine1}
                  {address.addressLine2 && `, ${address.addressLine2}`}
                  {address.landmark && `, Landmark: ${address.landmark}`}
                  <br />
                  {address.city}, {address.state}, {address.country} -{" "}
                  {address.pincode}
                </div>
              </div>
              <button
                onClick={() => setAddress({})}
                className="mt-6 px-5 py-2 bg-[#003366] text-white rounded-md hover:bg-[#002244] transition-all duration-300"
              >
                Edit Address
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSaveAddress}
              className="bg-white p-6 rounded-md shadow-sm border flex flex-col gap-4"
            >
              <div className="flex flex-wrap gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="flex-1 p-3 border rounded"
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="flex-1 p-3 border rounded"
                />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="p-3 border rounded w-full"
              />
              <input
                type="text"
                name="houseNo"
                value={formData.houseNo}
                onChange={handleChange}
                placeholder="House No / Building"
                required
                className="p-3 border rounded w-full"
              />
              <input
                type="text"
                name="addressLine1"
                value={formData.addressLine1}
                onChange={handleChange}
                placeholder="Street / Area"
                required
                className="p-3 border rounded w-full"
              />
              <input
                type="text"
                name="addressLine2"
                value={formData.addressLine2}
                onChange={handleChange}
                placeholder="Additional Address Line"
                className="p-3 border rounded w-full"
              />
              <input
                type="text"
                name="landmark"
                value={formData.landmark}
                onChange={handleChange}
                placeholder="Landmark"
                className="p-3 border rounded w-full"
              />
              <select
                name="country"
                value={formData.country}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    country: e.target.value,
                    state: "",
                    city: "",
                  })
                }
                required
                className="p-3 border rounded w-full"
              >
                <option value="">Select Country</option>
                {countries.map((country) => (
                  <option key={country.isoCode} value={country.isoCode}>
                    {country.name}
                  </option>
                ))}
              </select>
              <select
                name="state"
                value={formData.state}
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value, city: "" })
                }
                required
                className="p-3 border rounded w-full"
                disabled={!formData.country}
              >
                <option value="">Select State</option>
                {states.map((state) => (
                  <option key={state.isoCode} value={state.isoCode}>
                    {state.name}
                  </option>
                ))}
              </select>
              <select
                name="city"
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                required
                className="p-3 border rounded w-full"
                disabled={!formData.state}
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Pincode"
                required
                className="p-3 border rounded w-full"
              />
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                placeholder="Mobile Number"
                pattern="[0-9]{10}"
                required
                className="p-3 border rounded w-full"
              />
              <button
                type="submit"
                className="w-full bg-[#003366] text-white font-semibold py-2 rounded hover:bg-[#002244] transition"
              >
                Save Address
              </button>
            </form>
          )}
        </div>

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
            <button
              onClick={() =>{
                if(address.firstName && address.email && address.houseNo && address.addressLine1 && address.pincode && address.mobile) navigate("/checkout/payment")
                else toast.error("Address not Saved")}}
              className="w-full mt-5 bg-[#003366] text-white font-semibold py-3 rounded hover:bg-[#002244] transition"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Address;
