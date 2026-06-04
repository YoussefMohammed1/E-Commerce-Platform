import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Container,
  CircularProgress,
  Box,
} from "@mui/material";

import AddToCart from "../buttons/AddToCart";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/online_shop/public/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" style={{marginTop: "100px"}} >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container style={{marginTop: "100px"}}>
      <Typography variant="h4" mb={3}>
        Products
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {products.map((product) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
            <Card>
              <CardMedia
                component="img"
                height="400"
                image={`${product.image}`}
                alt={product.product_name}
              />
              <CardContent>
                <Typography variant="h6">{product.product_name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {product.description}
                </Typography>
                <Typography variant="h6" color="primary" mt={1}>
                  {product.price} EGP
                </Typography>
              </CardContent>
              <CardActions>
                <AddToCart product_id={product.id} />
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}