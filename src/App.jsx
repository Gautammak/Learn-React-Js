import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Admin from "./components/Admin";

import ProtectedRoute from "./routes/ProtectedRoute";
import AdminRoute from "./routes/AdminRoute";

import { getUser, logout } from "./utils/auth";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Login</Link>

        {user && (
          <>
            {" | "}
            <Link to="/dashboard">Dashboard</Link>
          </>
        )}

        {user?.role === "admin" && (
          <>
            {" | "}
            <Link to="/admin">Admin</Link>
          </>
        )}

        {user && (
          <>
            {" | "}
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user}>
              <Dashboard user={user} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute user={user}>
              <Admin />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;