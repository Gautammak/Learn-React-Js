import {
  useParams,
  Link
} from "react-router-dom";

function UserDetail() {

  const { id } = useParams();

  return (
    <div>
      <h2>User Detail</h2>

      <p>User ID: {id}</p>

      <Link to="edit">
        Edit User
      </Link>
    </div>
  );
}

export default UserDetail;