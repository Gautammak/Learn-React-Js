function Dashboard({ user }) {
  return (
    <>
      <h2>Dashboard</h2>

      <h3>Welcome {user.name}</h3>

      <p>Role: {user.role}</p>
    </>
  );
}

export default Dashboard;