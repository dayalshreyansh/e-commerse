import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "./AuthContext";
import CartContext from "./CartContext";

const AuthState = (props) => {
  const { cart, setCart } = useContext(CartContext);
  const host = "http://localhost:3001/ecommerceapi/auth";
  let navigate = useNavigate();
  const mapCartFromBackend = (dbCart) => {
    return dbCart.map((item) => ({
      id: item.product._id,
      size: item.size,
      quantity: item.quantity,
      product: {
        _id: item.product._id,
        name: item.product.name,
        price: item.product.price,
        discount: item.product.discount || 0,
        image: item.product.images?.[0]?.url || "",
        brand: item.product.brand || "",
      },
    }));
  };
  //Setting up ststes authtoken ans profile;
  const [authToken, setAuthToken] = useState(
    localStorage.getItem("authToken") || ""
  );
  const [profile, setProfile] = useState({
    id: "",
    name: "",
    email: "",
  });

  useEffect(() => {
    if (authToken) {
      getprofile();
    } else {
      setProfile({
        id: "",
        name: "",
        email: "",
      });
    }
  }, [authToken]);

  //get user info from token
  const getprofile = async (id) => {
    try {
      const response = await fetch(`${host}/getuser`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": authToken,
        },
      });

      const data = await response.json();
      setProfile({ id: data._id, name: data.name, email: data.email });
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  //logout function;
  const logout = () => {
    localStorage.removeItem("authToken");
    setAuthToken("");
    setCart([])
    navigate("/login");
  };
  //login function;
  const login = async (email, password) => {
    try {
      const response = await fetch(`${host}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (data.success) {
        setAuthToken(data.authToken);
        localStorage.setItem("authToken", data.authToken);
        const userRes = await fetch(`${host}/getuser`, {
          method: "POST",
          headers: {
            "auth-token": data.authToken,
            "Content-Type": "application/json",
          },
        });
        const userData = await userRes.json();
        if (userRes.ok) {
          const formattedCart = mapCartFromBackend(userData.cart);
          setCart(formattedCart);
          navigate("/");
        }
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.log(error);
    }
  };
  //sign up
  const signup = async (name, email, password) => {
    try {
      const response = await fetch(`${host}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      console.log("Signup Response:", data);
      if (data.success) {
        setAuthToken(data.authToken);
        localStorage.setItem("authToken", data.authToken);
        navigate("/");
        alert("Succesfully created account");
      } else {
        alert(data.error || "Signup failed. Please try again.");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <AuthContext.Provider
      value={{ login, signup, authToken, setAuthToken, logout, profile }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthState;
