import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("User");

  const searchRef = useRef();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("users"));
    if (saved) setUsers(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const addUser = () => {
    if (!name || !email) return;
    setUsers([...users, { id: Date.now(), name, email, role }]);
    setName("");
    setEmail("");
  };

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const clearAll = () => {
    setUsers([]);
  };

  const searchUser = () => {
    const value = searchRef.current.value.toLowerCase();
    setUsers(users.filter((u) => u.name.toLowerCase().includes(value)));
  };

  return (
    <div className="app-container">

      <div className="header">
        <div>
          <h1>CRUD App (Users)</h1>
          <div className="subtext">
            Assessment 9 • Hooks • Components • Lifting State Up
          </div>
        </div>

        <div className="search-box">
          <input ref={searchRef} placeholder="Search (uncontrolled via useRef)" />
          <button onClick={searchUser}>Search</button>
        </div>
      </div>

      <div className="form-section">
        <h3>Add User</h3>
        <div className="form-row">
          <input
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option>Admin</option>
            <option>User</option>
            <option>Manager</option>
          </select>
        </div>
        <button className="create-btn" onClick={addUser}>
          Create
        </button>
      </div>

      <div className="users-header">
        <h3>Users</h3>
        <div>
          Total: {users.length}
          <button className="clear-btn" onClick={clearAll} style={{ marginLeft: 10 }}>
            Clear All
          </button>
        </div>
      </div>

      <div className="user-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <div>{user.email}</div>
            <div className="role-badge">{user.role}</div>

            <div className="card-buttons">
              <button className="edit-btn">Edit</button>
              <button
                className="delete-btn"
                onClick={() => deleteUser(user.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;