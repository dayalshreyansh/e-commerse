import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import NavBar from "./Components/NavBar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Card from "./Components/Card";
import Men from "./pages/shop/Men";
import Layout from "./pages/shop/Layout";
import Women from "./pages/shop/Women";
import ScrollToTop from "./Components/ScrollToTop";
import Shop from "./pages/shop/Shop";
import FilterState from "./context/FilterState";
import Product from "./pages/Product";

import Checkout from "./pages/Checkout";
import Cart from "./pages/Cart";
import CartState from "./context/CartState";
import Address from "./pages/Address";
import AddressState from "./context/AddressState";
import Payment from "./pages/Payment";
import AuthState from "./context/AuthState";
import Wishlist from "./pages/Wishlist";

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from "./Components/Footer";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <FilterState>
        <CartState>
          <AddressState>
            <AuthState>
              <div className="">
                <NavBar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/wishlist" element={<Wishlist/>}/>
                  <Route path="/shop" element={<Layout />}>
                    <Route index element={<Shop />} />
                    <Route path="men" element={<Men />} />
                    <Route path="women" element={<Women />} />
                    <Route path=":slug" element={<Shop />} />
                    <Route path="product/:id" element={<Product />} />
                  </Route>
                  <Route path="/checkout" element={<Checkout />}>
                    <Route path="cart" element={<Cart />} />
                    <Route path="address" element={<Address />} />
                    <Route path="payment" element={<Payment />} />
                  </Route>
                </Routes>
                <Footer/>
                <ToastContainer autoClose={1500}/>
              </div>
            </AuthState>
          </AddressState>
        </CartState>
      </FilterState>
    </Router>
  );
}

export default App;
