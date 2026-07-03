import { Navigate } from "react-router-dom";

function ProtectedRoute({ user, children }) {
  return user ? children : <Navigate to="/" />;
}

export default ProtectedRoute;