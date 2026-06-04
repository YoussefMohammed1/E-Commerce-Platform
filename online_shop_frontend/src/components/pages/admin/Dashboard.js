import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import CategoryIcon from "@mui/icons-material/Category";
import ReceiptIcon from "@mui/icons-material/Receipt";

export default function Dashboard() {
  let token = localStorage.getItem("token");
  const [loading, setLoading] = useState(true);

  const [dash, setDash] = useState({
    users: 0,
    products: 0,
    categories: 0,
    orders: 0,
  });


  useEffect(() => {
    if (!token) return;
    // Users Count
    fetch("http://localhost/online_shop/public/api/users", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setDash((prev) => ({...prev, users:data.data.length}))
        setLoading(false)
      }
      );

    // Products Count
    fetch("http://localhost/online_shop/public/api/products", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
       .then((data) => {
        setDash((prev) => ({...prev, products:data.data.length}))
        setLoading(false)
      });

    // Categories Count
    fetch("http://localhost/online_shop/public/api/categories", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
       .then((data) => {
        setDash((prev) => ({...prev, categories:data.data.length}))
        setLoading(false)
      });

    // Orders Count
    fetch("http://localhost/online_shop/public/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
       .then((data) => {
        setDash((prev) => ({...prev, orders:data.data.length}))
        setLoading(false)
      });
  }, [token]);

  const cards = [
    {
      title: "Users",
      value: dash.users,
      icon: <PeopleIcon fontSize="large" />,
      link: "/dashboard/users",
      color: "#1976d2",
    },
    {
      title: "Products",
      value: dash.products,
      icon: <ShoppingBagIcon fontSize="large" />,
      link: "/dashboard/products",
      color: "#2e7d32",
    },
    {
      title: "Categories",
      value: dash.categories,
      icon: <CategoryIcon fontSize="large" />,
      link: "/dashboard/categories",
      color: "#ed6c02",
    },
    {
      title: "Orders",
      value: dash.orders,
      icon: <ReceiptIcon fontSize="large" />,
      link: "/dashboard/orders",
      color: "#9c27b0",
    },
  ];

  if (loading) return <CircularProgress style={{ marginTop: "100px" }} />;

  return (
    <Container style={{ marginTop: "100px" }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        style={{ marginBottom: "20px" }}
      >
        Admin Dashboard
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={card.title}>
            <Card style={{ borderTop: `4px solid ${card.color}` }}>
              <CardContent>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <Typography color="text.secondary" gutterBottom>
                      {card.title}
                    </Typography>
                    <Typography variant="h3" fontWeight="bold">
                      {card.value}
                    </Typography>
                  </div>
                  <div style={{ color: card.color }}>{card.icon}</div>
                </div>
                <Button
                  component={Link}
                  to={card.link}
                  size="small"
                  style={{ marginTop: "10px", color: card.color }}
                >
                  Manage →
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
