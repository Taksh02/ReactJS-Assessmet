import Layout from "../../components/Layout";

export default function UserDashboard() {
  return (
    <Layout>
      <h2>User Overview</h2>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Orders</h3>
          <p>8</p>
        </div>

        <div style={styles.card}>
          <h3>Pending Orders</h3>
          <p>2</p>
        </div>

        <div style={styles.card}>
          <h3>Completed Orders</h3>
          <p>6</p>
        </div>
      </div>
    </Layout>
  );
}

const styles = {
  cards: {
    display: "flex",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    flex: 1,
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
};