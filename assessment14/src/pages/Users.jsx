import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import { useDashboard } from "../context/DashboardContext";
import Card from "../components/ui/Card";

const Users = () => {
  const [users, setUsers] = useState([]);
  const { loading, setLoading, error, setError } = useDashboard();

  useEffect(() => {
    const getUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetchUsers();
        setUsers(res.data);
      } catch (err) {
        setError("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{color:"red"}}>{error}</p>;

  return (
    <Card title="Users List">
      {users.slice(0, 5).map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </Card>
  );
};

export default Users;