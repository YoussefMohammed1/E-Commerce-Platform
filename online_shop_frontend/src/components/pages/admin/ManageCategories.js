import { useEffect, useState } from "react";
import {
  Container, Typography, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, CircularProgress
} from "@mui/material";

const BASE_URL = "http://localhost/online_shop/public/api";
const token = localStorage.getItem("token");
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/json",
};

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [form, setForm] = useState({ category_name: "", image: null });

  // get all category
  const fetchCategories = () => {
    fetch(`${BASE_URL}/categories`, {
      headers: { Accept: "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.data || []);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // dialoge to add 
  const handleOpenAdd = () => {
    setEditCategory(null);
    setForm({ category_name: "", image: null });
    setOpen(true);
  };

  // dialoge to edit
  const handleOpenEdit = (category) => {
    setEditCategory(category);
    setForm({ category_name: category.category_name, image: null });
    setOpen(true);
  };

  // add or edit
  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("category_name", form.category_name);
    formData.append("image", form.image);
    if (editCategory) formData.append("_method", "PATCH");

    const url = editCategory
      ? `${BASE_URL}/categories/${editCategory.id}`
      : `${BASE_URL}/categories`;

    fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {

        if (editCategory) {
          setCategories(categories.map((cat) =>
            cat.id === data.data.id ? data.data : cat
          ));
        } else {
          setCategories([...categories, data.data]);
        }
        setOpen(false);
      });
  };

  // delete category
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    fetch(`${BASE_URL}/categories/${id}`, {
      method: "DELETE",
      headers,
    }).then(() => {
      setCategories(categories.filter((cat) => cat.id !== id));
    });
  };

  if (loading) return <CircularProgress style={{ marginTop: "100px" }} />;

  return (
    <Container style={{ marginTop: "100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <Typography variant="h4" fontWeight="bold">Manage Categories</Typography>
        <Button variant="contained" onClick={handleOpenAdd}>+ Add Category</Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#f5f5f5" }}>
              <TableCell>#</TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Products Count</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {categories.map((category, index) => (
              <TableRow key={category.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>
                  <img src={category.image} alt={category.category_name} width={50} height={50}
                    style={{ objectFit: "cover", borderRadius: "8px" }} />
                </TableCell>
                <TableCell>{category.category_name}</TableCell>
                <TableCell>{category.product_count ?? 0}</TableCell>
                <TableCell>
                  <Button variant="outlined" size="small" onClick={() => handleOpenEdit(category)}
                    style={{ marginRight: "8px" }}>
                    Edit
                  </Button>
                  <Button variant="contained" color="error" size="small" onClick={() => handleDelete(category.id)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{editCategory ? "Edit Category" : "Add Category"}</DialogTitle>
        <DialogContent>
          <TextField
            label="Category Name" fullWidth margin="normal"
            value={form.category_name}
            onChange={(e) => setForm({ ...form, category_name: e.target.value })}
          />
          <Button variant="outlined" component="label" style={{ marginTop: "10px" }}>
            Upload Image
            <input type="file" hidden accept="image/*"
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
            {editCategory ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}