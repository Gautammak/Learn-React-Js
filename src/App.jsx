import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import UserLayout from "./layouts/userLayout.jsx";
import UsersList from "./pages/userList.jsx";
import UserDetail from "./pages/userDetails.jsx";
import UserEdit from "./pages/userEdit.jsx";
import UserCreate from "./pages/userCreate.jsx";
import NotFound from "./pages/notFound.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/users" element={<UserLayout />}>

          <Route
            index
            element={<UsersList />}
          />

          <Route
            path="create"
            element={<UserCreate />}
          />

          <Route
            path=":id"
            element={<UserDetail />}
          />

          <Route
            path=":id/edit"
            element={<UserEdit />}
          />

        </Route>

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
