import { useState, useEffect, useContext } from "react";
import CartContext from "./CartContext";
import AuthContext from "./AuthContext";

const CartState = (props) => {
  const authToken = localStorage.getItem("authToken");
  const [cart, setCart] = useState(() => {
    const localCart = localStorage.getItem("cart");
    return localCart ? JSON.parse(localCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = async (product, selectedSize) => {
    const addreq = await fetch(
      "http://localhost:3001/ecommerceapi/auth/addToCart",
      {
        method: "POST",
        headers: {
          "auth-token": authToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: product._id,
          size: selectedSize,
        }),
      }
    );
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product._id && item.size === selectedSize
      );

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product._id && item.size === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prevCart,
          {
            id: product._id,
            size: selectedSize,
            quantity: 1,
            product: {
              _id: product._id,
              name: product.name,
              price: product.price,
              image: product.images?.[0]?.url || "",
              discount: product.discount || 0,
              brand: product.brand || "",
            },
          },
        ];
      }
    });
  };
  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.product.price;
      const discount = item.product.discount || 0;
      const quantity = item.quantity;

      const itemTotal = price * quantity;
      const discountAmount = itemTotal * (discount / 100);
      const finalAmount = itemTotal - discountAmount;

      return total + finalAmount;
    }, 0);
  };
  const clearCart =async () => {
    setCart([]);
    const clearreq = await fetch(
      "http://localhost:3001/ecommerceapi/auth/clearCart",
      {
        method: "POST",
        headers: {
          "auth-token": authToken,
          "Content-Type": "application/json",
        },
      }
    );
  };
  const updateQuantity = async (productId, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      const decreaseQtyreq = await fetch(
        "http://localhost:3001/ecommerceapi/auth/decreaseCartQyt",
        {
          method: "POST",
          headers: {
            "auth-token": authToken,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: productId,
            size: size,
          }),
        }
      );
    } else {
      const currentItem = cart.find(
        (item) => item.id === productId && item.size === size
      );
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === productId && item.size === size
            ? { ...item, quantity }
            : item
        )
      );
      if(currentItem.quantity<quantity){
        const addreq = await fetch(
        "http://localhost:3001/ecommerceapi/auth/addToCart",
        {
          method: "POST",
          headers: {
            "auth-token": authToken,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: productId,
            size: size,
          }),
        }
      );
      }else{
        const decreaseQtyreq = await fetch(
        "http://localhost:3001/ecommerceapi/auth/decreaseCartQyt",
        {
          method: "POST",
          headers: {
            "auth-token": authToken,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            productId: productId,
            size: size,
          }),
        }
      );
      }
    }
  };

  const removeFromCart =async (productId, size) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.id === productId && item.size === size))
    );
    const delreq = await fetch(
      "http://localhost:3001/ecommerceapi/auth/delItemCart",
      {
        method: "POST",
        headers: {
          "auth-token": authToken,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          size,
        }),
      }
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getTotal,
      }}
    >
      {props.children}
    </CartContext.Provider>
  );
};

export default CartState;
