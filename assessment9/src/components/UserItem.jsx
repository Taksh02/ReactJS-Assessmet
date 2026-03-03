function UserItem({ user, deleteUser, setEditUser }) {
  return (
    <div className="user-card">
      <div className="user-info">
        {user.name} - {user.email}
      </div>

      <div className="actions">
        <button
          className="edit-btn"
          onClick={() => setEditUser(user)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteUser(user.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default UserItem;   // ✅ VERY IMPORTANT