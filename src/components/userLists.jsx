import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  const usersPerPage = 3;

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Pagination Logic
  const startIndex = (page - 1) * usersPerPage;
  const endIndex = startIndex + usersPerPage;

  const currentUsers = users.slice(startIndex, endIndex);

  const totalPages = Math.ceil(users.length / usersPerPage);

  // Loading State
  if (loading) {
    return <h3>Loading users...</h3>;
  }

  // Error State
  if (error) {
    return <h3>Error: {error}</h3>;
  }

  // Empty State
  if (!users.length) {
    return <h3>No Users Found</h3>;
  }

  return (
    <div>
      {currentUsers.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid #ddd",
            marginBottom: "10px",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          <h4>{user.name}</h4>
          <p>{user.email}</p>
          <p>{user.phone}</p>
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span style={{ margin: "0 15px" }}>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default UserList;