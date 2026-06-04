import { useEffect, useState } from "react";
import {
  Container, Typography, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Dialog, DialogTitle,
  DialogContent, DialogActions, MenuItem, TextField, CircularProgress, Chip
} from "@mui/material";

const BASE_URL = "http://localhost/online_shop/public/api";
const token = localStorage.getItem("token");
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/json",
};

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [status, setStatus] = useState("");

    // all orders
  const fetchOrders = () => {
    fetch(`${BASE_URL}/orders`, { headers })
      .then((res) => res.json())
      .then((data) => {
        setOrders(data.data || []);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // dialoge to cahnge status
  const handleOpenEdit = (order) => {
    setSelectedOrder(order);
    setStatus(order.status);
    setOpen(true);
  };

  // update status
  const handleUpdateStatus = () => {
    fetch(`${BASE_URL}/orders/${selectedOrder.id}`, {
      method: "PUT",
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    })
      .then((res) => res.json())
      .then((data) => {
        setOrders(orders.map((order) =>
          order.id === selectedOrder.id
            ? { ...order, status: data.data.status }
            : order
        ));
        setOpen(false);
      });
  };

  // delete order
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    fetch(`${BASE_URL}/orders/${id}`, {
      method: "DELETE",
      headers,
    }).then(() => {
      setOrders(orders.filter((order) => order.id !== id));
    });
  };

  // color of status
  const getStatusColor = (status) => {
    switch (status) {
      case "pending": return "warning";
      case "processing": return "info";
      case "completed": return "success";
      case "cancelled": return "error";
      default: return "default";
    }
  };

  if (loading) return <CircularProgress style={{ marginTop: "100px" }} />;

  return (
    <Container style={{ marginTop: "100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <Typography variant="h4" fontWeight="bold">Manage Orders</Typography>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#f5f5f5" }}>
              <TableCell>#</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Total Price</TableCell>
              <TableCell>Payment Status</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Items</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order, index) => (
              <TableRow key={order.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{order.user?.name ?? "N/A"}</TableCell>
                <TableCell>${order.total_price}</TableCell>
                <TableCell>
                  <Chip
                    label={order.payment_status}
                    color={order.payment_status === "paid" ? "success" : "warning"}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={order.status}
                    color={getStatusColor(order.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {order.order_items?.map((item) => (
                    <div key={item.id} style={{ fontSize: "12px" }}>
                      {item.product?.product_name} x{item.quantity}
                    </div>
                  ))}
                </TableCell>
                <TableCell>
                  <Button variant="outlined" size="small" onClick={() => handleOpenEdit(order)}
                    style={{ marginRight: "8px" }}>
                    Edit Status
                  </Button>
                  <Button variant="contained" color="error" size="small" onClick={() => handleDelete(order.id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Update Order Status</DialogTitle>
        <DialogContent>
          <TextField
            select label="Status" fullWidth margin="normal"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="processing">Processing</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="cancelled">Cancelled</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdateStatus}>Update</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}