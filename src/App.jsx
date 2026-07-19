import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

const Dashboard = lazy(() => import("./pages/dashboard"));
const Employees = lazy(() => import("./pages/employee"));

export default function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          padding: 20,
          display: "flex",
          gap: 20,
        }}
      >
        <Link to="/">Dashboard</Link>

        <Link to="/employees">Employees</Link>
      </nav>

      <Suspense fallback={<h2>Loading Page...</h2>}>
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/employees"
            element={<Employees />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}