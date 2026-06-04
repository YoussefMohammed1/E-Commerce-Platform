import { Grid, Container, Button } from "@mui/material";
import { useCart } from "../../contexts/CartContext";
import { usePayment } from "../../contexts/PaymentContext";
import { Link } from "react-router-dom";

import IconButton from "@mui/material/IconButton";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";



export default function Cart() {
  const { cartItems, loading, cartCount, updateQuantity, removeItem } =useCart();

  const { checkout } = usePayment();

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  if (loading) {
    return (
      <div style={{ marginTop: "100px" }}>
        <p className="text-gray-500 text-lg">Loading cart...</p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div style={{ marginTop: "100px" }}>
        <IconButton color="primary" aria-label="add to shopping cart">
          <AddShoppingCartIcon style={{ fontSize: "200px" }} />
        </IconButton>
        <h3 className="text-2xl font-medium text-gray-700">
          Your cart is empty

        </h3>

        <Button
          variant="outlined"
          component={Link}
          to = "/products"
        >
          Add products
        </Button>
      </div>
    );
  }

  return (
    <Container style={{ marginTop: "100px" }}>
      <h1 className="text-2xl font-medium text-gray-800 mb-6">
        Shopping Cart{" "}
        <span className="text-sm font-normal text-gray-400">
          ({cartCount} items)
        </span>
      </h1>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {/*  قائمة المنتجات */}
        <Grid
          style={{ border: "1px solid #ddd" }}
          size={{ xs: 12, sm: 6, md: 8 }}
        >
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 items-center bg-white border border-gray-100 rounded-xl p-4"
              style={{ marginBottom: "20px", marginTop: "20px" }}
            >
              {/* صورة المنتج */}
              <img
                src={item.image}
                alt={item.name}
                height={"200"}
                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
              />

              {/* Product Details (name, price) */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 text-sm">{item.name}</p>
                <p className="text-xs text-gray-400 mt-1">${item.price}</p>

                {/* start Control of quantitiy */}
                <div className="flex items-center gap-2 mt-3">
                  <Button
                    onClick={() => updateQuantity(item.id, -1)}
                    variant="outlined"
                    style={{ marginRight: "10px" }}
                  >
                    −
                  </Button>
                  <span style={{ fontWeight: "bold" }}>{item.quantity}</span>
                  <Button
                    onClick={() => updateQuantity(item.id, 1)}
                    variant="outlined"
                    style={{ marginLeft: "10px" }}
                  >
                    +
                  </Button>
                </div>
                {/* end Control of quantitiy */}
              </div>

              <div className="flex flex-col items-end gap-2">
                {/* total price */}
                <p className="font-medium text-gray-800 text-sm">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                {/* button to remove item from cart */}
                <Button onClick={() => removeItem(item.id)} variant="contained">
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </Grid>

        {/* ORDER SUMMARY */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <h1 className="font-medium text-gray-800 mb-4">Order Summary</h1>

          <div className="flex flex-col gap-3 text-sm mb-4">
            <div style={{ marginTop: "10px" }}>
              Subtotal: ${subtotal.toFixed(2)}
            </div>
            <div style={{ marginTop: "10px" }}>Shipping Free</div>
            <div style={{ marginTop: "10px" }}>
              Tax (10%): ${tax.toFixed(2)}
            </div>
          </div>

          <div
            className="border-t border-gray-100 pt-4 flex justify-between mb-4"
            style={{ marginTop: "10px" }}
          >
            <span className="font-medium text-gray-800">Total: </span>
            <span className="font-medium text-gray-800">
              ${total.toFixed(2)}
            </span>
          </div>

          <Button
            variant="contained"
            style={{ marginTop: "10px" }}
            onClick={() => {
              checkout();
            }}
          >
            Proceed to checkout
          </Button>

          <a
            href="/products"
            className="block text-center mt-3 text-sm text-gray-400 hover:text-gray-600"
            style={{ display: "block", marginTop: "10px" }}
          >
            Continue shopping
          </a>
        </Grid>
      </Grid>
    </Container>
  );
}
