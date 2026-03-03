import UserItem from "./UserItem";

function UserList({ users, deleteUser, setEditUser }) {
  return (
    <div>
      {users.map((user) => (
        <UserItem
          key={user.id}
          user={user}
          deleteUser={deleteUser}
          setEditUser={setEditUser}
        />
      ))}
    </div>
  );
}

export default UserList;