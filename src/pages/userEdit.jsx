import {
  useParams,
  useNavigate
} from "react-router-dom";

function UserEdit() {

  const { id } = useParams();
  const navigate = useNavigate();

  const handleSave = () => {

    alert("User Updated");

    navigate(`/users/${id}`);
  };

  return (
    <div>

      <h2>Edit User</h2>

      <input
        type="text"
        placeholder="Enter Name"
      />

      <button onClick={handleSave}>
        Save
      </button>

    </div>
  );
}

export default UserEdit;