import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export let CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  let navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    fetch("http://localhost/online_shop/public/api/cart", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setCartItems(data.data ?? []);
        setLoading(false);
      });
  }, [token]);

  const cleanCart = () => {
    setCartItems([]);
  };

  const checkForStockToAddToCart = (product_id) => {
    fetch(`http://localhost/online_shop/public/api/products/${product_id}`)
      .then((res) => res.json())
      .then((data) => {
        if (token) {
          if (data.data.stock > 0) {
            addToCart(product_id);
          } else {
            alert("stock empty");
          }
        } else {
          navigate("/login");
        }
      });
  };

  const addToCart = (product_id) => {
    if (token) {
      fetch("http://localhost/online_shop/public/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ product_id }),
      })
        .then((res) => res.json())
        .then((data) => {
          const existing = cartItems.find((i) => i.product_id === product_id);
          if (existing) {
            let added = cartItems.map((item) =>
              item.product_id == product_id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            );

            setCartItems(added);
          } else {
            setCartItems([...cartItems, data.data]);
          }
        });
    } else {
      navigate("/login");
    }
  };

  const updateQuantity = async (id, increase_or_decrease) => {
    const item = cartItems.find((i) => i.id === id);

    if (increase_or_decrease == 1 && item.stock == 0) {
      alert("Out of stock");
      return;
    }

    const newQty = Math.max(1, item.quantity + increase_or_decrease);

    const response = await fetch(
      `http://localhost/online_shop/public/api/cart/${id}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ quantity: newQty }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    setCartItems((prev) =>
      prev.map((el) =>
        el.id == id
          ? { ...el, quantity: data.data.quantity, stock: data.data.stock }
          : el,
      ),
    );
  };


  //   function to delete product from cart
  const removeItem = (id) => {
    let deleteItem = cartItems.filter((el) => el.id !== id);
    setCartItems(deleteItem);

    fetch(`http://localhost/online_shop/public/api/cart/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        cartCount,
        updateQuantity,
        removeItem,
        addToCart,
        cleanCart,
        checkForStockToAddToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  return useContext(CartContext);
}
