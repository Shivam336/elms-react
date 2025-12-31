import {
  createBrowserRouter,
  createRoutesFromChildren,
  Route,
  RouterProvider,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import UserDashboard from "./pages/UserDashboard";
import UserApplyLeave from "./pages/UserApplyLeave";
import UserUpdatePassword from "./pages/UserUpdatePassword";
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCreateUser from "./pages/AdminCreateUser";
import AdminCompletedRequst from "./pages/AdminCompletedRequst";
import Unauthorized from "./pages/Unauthorized";
import PrivateRoute from "./PrivateRoute";
function App() {
  const router = createBrowserRouter(
    createRoutesFromChildren(
      <>
        <Route path="/auth" element={<LoginPage />} />
        <Route index element={<LoginPage />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route
          path="/user"
          element={
            <PrivateRoute role="ROLE_USER">
              <UserLayout />
            </PrivateRoute>
          }
        >
          <Route path="/user/userDashboard" element={<UserDashboard />} />
          <Route path="/user/apply-leave" element={<UserApplyLeave />} />
          <Route
            path="/user/update-password"
            element={<UserUpdatePassword />}
          />
        </Route>

        <Route
          path="/admin"
          element={
            <PrivateRoute role="ROLE_ADMIN">
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route path="/admin/adminDashboard" element={<AdminDashboard />} />
          <Route
            path="/admin/request-completed"
            element={<AdminCompletedRequst />}
          />
          <Route path="/admin/create-user" element={<AdminCreateUser />} />
        </Route>
      </>
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
