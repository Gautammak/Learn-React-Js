import { login } from "../utils/auth";

function Login({ setUser }) {
  const loginAdmin = () => {
    const user = {
      name: "Gautam",
      role: "admin",
      token: "abc123",
    };

    login(user);
    setUser(user);
  };

  const loginEmployee = () => {
    const user = {
      name: "Rahul",
      role: "employee",
      token: "xyz456",
    };

    login(user);
    setUser(user);
  };

  return (
    <>
      <h2>Login Page</h2>

      <button onClick={loginAdmin}>Login as Admin</button>

      <br />
      <br />

      <button onClick={loginEmployee}>Login as Employee</button>
    </>
  );
}

export default Login;