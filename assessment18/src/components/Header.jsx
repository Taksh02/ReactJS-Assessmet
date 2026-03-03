import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.header}>
      <div>
        <h2 style={{ margin: 0 }}>Role Dashboard</h2>
        <p style={{ margin: 0, color: "#6b7280" }}>
          Signed in as <strong>{user?.email}</strong> ({user?.role})
        </p>
      </div>

      <button style={styles.button} onClick={logout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  header: {
    background: "#ffffff",
    padding: "20px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
  },
  button: {
    background: "linear-gradient(90deg,#ef4444,#dc2626)",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};