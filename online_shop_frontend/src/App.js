import "./App.css";

import { Routes, Route, Link } from "react-router-dom";

import Products from "./components/pages/Products";
import Categories from "./components/pages/Categories";
import Cart from "./components/pages/Cart";
import CategoryProducts from "./components/pages/CategoryProducts";

import ResponsiveAppBar from "./components/navbar/ResponsiveAppBar";
import Auth from "./components/pages/Auth";

import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";
import { PaymentProvider } from "./contexts/PaymentContext";
import PaymentSuccess from "./components/pages/PaymentSuccess";
// Import Admin Routes
import AdminRoute from "./components/pages/AdminRoute";
import Dashboard from "./components/pages/admin/Dashboard";
import ManageProducts from "./components/pages/admin/ManageProducts";
import ManageCategories from "./components/pages/admin/ManageCategories";
import ManageOrders from "./components/pages/admin/ManageOrders";
import ManageUsers from "./components/pages/admin/ManageUsers";

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <CartProvider>
          <PaymentProvider>
            <ResponsiveAppBar />

            <Link to="/"></Link>
            <Link to="/products"></Link>
            <Link to="/categories"></Link>
            <Link to="/cart"></Link>

            <Routes>
              <Route path="/login" element={<Auth />} />
              <Route path="/products" element={<Products />} />
              <Route path="/" element={<Products />} />

              <Route path="/categories">
                <Route index element={<Categories />}></Route>
                <Route
                  path=":id/:categoryName"
                  element={<CategoryProducts />}
                ></Route>
              </Route>

              <Route path="/cart" element={<Cart />} />
              <Route path="/payment/success" element={<PaymentSuccess />} />

              {/* Admin Routes */}
              <Route
                path="/dashboard"
                element={
                  <AdminRoute>
                    <Dashboard />
                  </AdminRoute>
                }
              />
              <Route
                path="/dashboard/products"
                element={
                  <AdminRoute>
                    <ManageProducts />
                  </AdminRoute>
                }
              />
              <Route
                path="/dashboard/categories"
                element={
                  <AdminRoute>
                    <ManageCategories />
                  </AdminRoute>
                }
              />
              <Route
                path="/dashboard/orders"
                element={
                  <AdminRoute>
                    <ManageOrders />
                  </AdminRoute>
                }
              />
              <Route
                path="/dashboard/users"
                element={
                  <AdminRoute>
                    <ManageUsers />
                  </AdminRoute>
                }
              />
            </Routes>
          </PaymentProvider>
        </CartProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
