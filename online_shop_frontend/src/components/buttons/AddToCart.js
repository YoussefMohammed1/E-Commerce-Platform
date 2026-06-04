import { Button } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { useCart } from "../../contexts/CartContext";

export default function AddToCart({ product_id }) {

  const { checkForStockToAddToCart } = useCart();

  const handleAddToCart = () => {
    checkForStockToAddToCart(product_id)
  };
  return (
    <Button
      variant="contained"
      startIcon={<ShoppingCartIcon />}
      fullWidth
      onClick={handleAddToCart}
    >
      Add to Cart
    </Button>
  );
}
