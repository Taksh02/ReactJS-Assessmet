import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleRoute from "./auth/RoleRoute";
import ErrorBoundary from "./components/ErrorBoundary";

import Login from "./pages/Login";
import Forbidden from "./pages/Forbidden";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageProducts from "./pages/admin/ManageProducts";

import UserDashboard from "./pages/user/UserDashboard";
import Profile from "./pages/user/Profile";
import Orders from "./pages/user/Orders";

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/forbidden" element={<Forbidden />} />

          <Route
            path="/admin"
            element={
              <RoleRoute allowedRole="admin">
                <AdminDashboard />
              </RoleRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <RoleRoute allowedRole="admin">
                <ManageUsers />
              </RoleRoute>
            }
          />

          <Route
            path="/admin/products"
            element={
              <RoleRoute allowedRole="admin">
                <ManageProducts />
              </RoleRoute>
            }
          />

          <Route
            path="/user"
            element={
              <RoleRoute allowedRole="user">
                <UserDashboard />
              </RoleRoute>
            }
          />

          <Route
            path="/user/profile"
            element={
              <RoleRoute allowedRole="user">
                <Profile />
              </RoleRoute>
            }
          />

          <Route
            path="/user/orders"
            element={
              <RoleRoute allowedRole="user">
                <Orders />
              </RoleRoute>
            }
          />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}