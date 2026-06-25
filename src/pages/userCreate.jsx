import { useNavigate } from "react-router-dom";

function UserCreate() {

  const navigate = useNavigate();

  const handleCreate = () => {

    alert("User Created");

    navigate("/users");
  };

  return (
    <div>

      <h2>Create User</h2>

      <input
        type="text"
        placeholder="Name"
      />

      <button onClick={handleCreate}>
        Create
      </button>

    </div>
  );
}

export default UserCreate;