import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./AuthProvider";

const PrivateRoute = ({ children, role }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading)
    return (
      <div>
        <h1>Loading</h1>
      </div>
    );

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (user.exp * 1000 < Date.now()) {
    alert("Your Token Expired, Need to Login");
    return <Navigate to="/auth" replace />;
  }

  if (role && !user.role.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default PrivateRoute;
