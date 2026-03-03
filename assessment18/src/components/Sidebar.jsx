import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const linkStyle = ({ isActive }) => ({
    padding: "12px 15px",
    borderRadius: "8px",
    textDecoration: "none",
    color: isActive ? "#fff" : "#1f2937",
    background: isActive ? "linear-gradient(90deg,#6366f1,#4f46e5)" : "transparent",
    fontWeight: "500",
    transition: "0.3s",
  });

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>Premium</h2>

      {user?.role === "admin" && (
        <>
          <NavLink to="/admin" style={linkStyle}>Overview</NavLink>
          <NavLink to="/admin/users" style={linkStyle}>Manage Users</NavLink>
          <NavLink to="/admin/products" style={linkStyle}>Manage Products</NavLink>
        </>
      )}

      {user?.role === "user" && (
        <>
          <NavLink to="/user" style={linkStyle}>Overview</NavLink>
          <NavLink to="/user/profile" style={linkStyle}>Profile</NavLink>
          <NavLink to="/user/orders" style={linkStyle}>Orders</NavLink>
        </>
      )}
    </div>
  );
}

const styles = {
  sidebar: {
    width: "240px",
    background: "#ffffff",
    padding: "30px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxShadow: "4px 0 10px rgba(0,0,0,0.05)",
  },
  logo: {
    marginBottom: "30px",
    color: "#4f46e5",
  },
};