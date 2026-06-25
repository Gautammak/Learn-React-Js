import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Mike" },
  { id: 3, name: "David" }
];

function UsersList() {
  return (
    <div>
      <h2>Users List</h2>

      <Link to="/users/create">
        Create User
      </Link>

      {users.map(user => (
        <div key={user.id}>
          {user.name}

          <Link
            to={`/users/${user.id}`}
          >
            View
          </Link>
        </div>
      ))}
    </div>
  );
}

export default UsersList;