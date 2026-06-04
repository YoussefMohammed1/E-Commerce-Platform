import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  Tabs,
  Tab,
  TextField,
  Button,
  Typography,
  Alert,
} from "@mui/material";
import { useAuth } from "../../contexts/AuthContext";

export default function Auth() {
  const [tab, setTab] = useState(0);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const { login, isDark } = useAuth();

  const handleLogin = () => {
    setError(null);
    fetch("http://localhost/online_shop/public/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.token) {
          login(data.token, data.user);
          navigate("/");
        } else {
          setError(data.message || "Login failed");
        }
      });
  };

  const handleRegister = () => {
    setError(null);
    fetch("http://localhost/online_shop/public/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(registerData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.token) {
          login(data.token, data.user);   
          navigate("/");
        } else {
          setError(data.message || "Register failed");
        }
      });
  };

  return (
    <Container maxWidth="sm" style={{marginTop: "100px"}}>
      <Box
        sx={{
          border: "1px solid #e0e0e0",
          borderRadius: 2,
          p: 4,
          backgroundColor: "white"
        }}
      >
        <Typography variant="h5" mb={2} textAlign="center" style={{color: isDark ? "black" : "black"}}>
          Welcome
        </Typography>

        <Tabs
          value={tab}
          onChange={(e, val) => {
            setTab(val);
            setError(null);
            setSuccess(null);
          }}
          centered
          sx={{ mb: 3 }}
        >
          <Tab label="Login" />
          <Tab label="Register" />
        </Tabs>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {success}
          </Alert>
        )}

        {tab === 0 && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
            />
            <Button variant="contained" fullWidth onClick={handleLogin}>
              Login
            </Button>
          </Box>
        )}

        {tab === 1 && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Name"
              fullWidth
              value={registerData.name}
              onChange={(e) =>
                setRegisterData({ ...registerData, name: e.target.value })
              }
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
            />
            <TextField
              label="Confirm Password"
              type="password"
              fullWidth
              value={registerData.password_confirmation}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  password_confirmation: e.target.value,
                })
              }
            />
            <Button variant="contained" fullWidth onClick={handleRegister}>
              Register
            </Button>
          </Box>
        )}
      </Box>
    </Container>
  );
}
