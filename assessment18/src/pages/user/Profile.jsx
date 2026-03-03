import Layout from "../../components/Layout";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Layout>
      <h2>Profile</h2>
      <p>Name: {user?.email}</p>
      <p>Role: {user?.role}</p>
    </Layout>
  );
}