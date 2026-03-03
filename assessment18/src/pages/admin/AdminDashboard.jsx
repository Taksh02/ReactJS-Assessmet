import Layout from "../../components/Layout";

export default function AdminDashboard() {
  return (
    <Layout>
      <h2>Admin Overview</h2>

      <div style={styles.grid}>
        <div style={{ ...styles.card, background: "linear-gradient(135deg,#6366f1,#4f46e5)" }}>
          <h3>Total Users</h3>
          <p>120</p>
        </div>

        <div style={{ ...styles.card, background: "linear-gradient(135deg,#10b981,#059669)" }}>
          <h3>Total Products</h3>
          <p>45</p>
        </div>

        <div style={{ ...styles.card, background: "linear-gradient(135deg,#f59e0b,#d97706)" }}>
          <h3>Revenue</h3>
          <p>$12,400</p>
        </div>
      </div>
    </Layout>
  );
}

const styles = {
  grid: {
    display: "flex",
    gap: "20px",
    marginTop: "25px",
  },
  card: {
    flex: 1,
    color: "white",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
};