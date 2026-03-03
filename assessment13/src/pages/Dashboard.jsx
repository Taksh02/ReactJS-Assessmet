import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <h1>Dashboard 🔐</h1>

      <Link to="/profile">Go to Profile</Link>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;