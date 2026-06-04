import { useEffect, useState } from "react";
import {
  Container, Typography, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, CircularProgress, Chip
} from "@mui/material";

const BASE_URL = "http://localhost/online_shop/public/api";
const token = localStorage.getItem("token");
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/json",
};

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    fetch(`${BASE_URL}/users`, { headers })
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.data || []);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    fetch(`${BASE_URL}/users/${id}`, {
      method: "DELETE",
      headers,
    }).then(() => {
      setUsers(users.filter((user) => user.id !== id));
    });
  };

  if (loading) return <CircularProgress style={{ marginTop: "100px" }} />;

  return (
    <Container style={{ marginTop: "100px" }}>
      <div style={{ marginBottom: "20px" }}>
        <Typography variant="h4" fontWeight="bold">Manage Users</Typography>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow style={{ backgroundColor: "#f5f5f5" }}>
              <TableCell>#</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={user.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Chip
                    label={user.role}
                    color={user.role === "admin" ? "error" : "primary"}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}