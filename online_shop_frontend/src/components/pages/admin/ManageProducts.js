import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  CircularProgress,
} from "@mui/material";

const BASE_URL = "http://localhost/online_shop/public/api";
const token = localStorage.getItem("token");

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState({
    product_name: "",
    price: "",
    stock: "",
    category_id: "",
    image: null,
    is_active: true,
  });

  // all products
  const fetchProducts = () => {
    fetch(`${BASE_URL}/products`, {
      headers: {
        Accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data || []);
        setLoading(false);
      });
  };

  // all category for dropdown
  const fetchCategories = () => {
    fetch(`${BASE_URL}/categories`, {
      headers: {
        Accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setCategories(data.data || []));
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // open dialoge to add product
  const handleOpenAdd = () => {
    setEditProduct(null);
    setForm({
      product_name: "",
      price: "",
      stock: "",
      category_id: "",
      image: null,
      is_active: true,
    });
    setOpen(true);
  };

  // edit dialoge
  const handleOpenEdit = (product) => {
    setEditProduct(product);
    setForm({
      product_name: product.product_name,
      price: product.price,
      stock: product.stock,
      category_id: product.category_id,
      image: null,
      is_active: product.is_active,
    });
    setOpen(true);
  };

  // add or edit
  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("product_name", form.product_name);
    formData.append("price", form.price);
    formData.append("stock", form.stock);
    formData.append("category_id", form.category_id);
    formData.append("is_active", form.is_active ? 1 : 0);
    formData.append("image", form.image);

    const url = editProduct
      ? `${BASE_URL}/products/${editProduct.id}`
      : `${BASE_URL}/products`;

    // Laravel مش بيدعم PUT مع FormData — نستخدم POST + _method
    if (editProduct) formData.append("_method", "PATCH");

    fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`,  Accept: "application/json", },
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (editProduct) {
          setProducts(
            products.map((product) =>
              product.id === data.data.id ? data.data : product,
            ),
          );
        } else {
          setProducts([...products, data.data]);
        }
        setOpen(false);
      });
  };

  // delete product
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    fetch(`${BASE_URL}/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }).then(() => {
      setProducts(products.filter((product) => product.id != id));
    });
  };

  if (loading) return <CircularProgress style={{ marginTop: "100px" }} />;

  return (
    <Container style={{ marginTop: "100px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          Manage Products
        </Typography>
        <Button variant="contained" onClick={handleOpenAdd}>
          + Add Product
        </Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#f5f5f5" }}>
              <TableCell>#</TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product, index) => (
              <TableRow key={product.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>
                  <img
                    src={product.image}
                    alt={product.product_name}
                    width={50}
                    height={50}
                    style={{ objectFit: "cover", borderRadius: "8px" }}
                  />
                </TableCell>
                <TableCell>{product.product_name}</TableCell>
                <TableCell>${product.price}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>{product.category_id}</TableCell>
                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleOpenEdit(product)}
                    style={{ marginRight: "8px" }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog للإضافة والتعديل */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {editProduct ? "Edit Product" : "Add Product"}
        </DialogTitle>
        <DialogContent>
          <TextField
            label="Product Name"
            fullWidth
            margin="normal"
            value={form.product_name}
            onChange={(e) => setForm({ ...form, product_name: e.target.value })}
          />
          <TextField
            label="Price"
            fullWidth
            margin="normal"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <TextField
            label="Stock"
            fullWidth
            margin="normal"
            type="number"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
          />
          <TextField
            select
            label="Category"
            fullWidth
            margin="normal"
            value={form.category_id}
            onChange={(e) => setForm({ ...form, category_id: e.target.value })}
          >
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat.category_name}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Status"
            fullWidth
            margin="normal"
            value={form.is_active}
            onChange={(e) => setForm({ ...form, is_active: e.target.value })}
          >
            <MenuItem value={true}>Active</MenuItem>
            <MenuItem value={false}>Inactive</MenuItem>
          </TextField>
          <Button
            variant="outlined"
            component="label"
            style={{ marginTop: "10px" }}
          >
            {editProduct ? "Edit Image" : "Upload Image"}
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
            />
          </Button>
          {form.image && (
            <Typography variant="caption" style={{ marginLeft: "10px" }}>
              {form.image.name}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            {editProduct ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
