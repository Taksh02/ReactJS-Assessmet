import Card from "../components/ui/Card";

const Overview = () => {
  return (
    <>
      <Card title="Total Users">
        <h2>120</h2>
      </Card>

      <Card title="Total Orders">
        <h2>320</h2>
      </Card>

      <Card title="Revenue Chart">
        <div style={{ height: "150px", background: "#e2e8f0", display:"flex", alignItems:"center", justifyContent:"center" }}>
          Chart Placeholder
        </div>
      </Card>
    </>
  );
};

export default Overview;