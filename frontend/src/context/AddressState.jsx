import { useState, useEffect } from "react";
import AddressContext from "./AddressContext";

const AddressState = (props) => {
  const storedAddress = localStorage.getItem("userAddress");
  const initialAddress = storedAddress
    ? JSON.parse(storedAddress)
    : {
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
      };

  const [address, setAddress] = useState(initialAddress);

  useEffect(() => {
    localStorage.setItem("userAddress", JSON.stringify(address));
  }, [address]);

  return (
    <AddressContext.Provider value={{ address, setAddress }}>
      {props.children}
    </AddressContext.Provider>
  );
};

export default AddressState;
