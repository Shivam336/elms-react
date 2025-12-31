import React, { useContext } from "react";
import { AuthContext } from "../AuthProvider";
// import LogoImage from "../assets/images/logo.png";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const UserHeader = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = () => {
    let confirm = window.confirm("Are you sure, You want to log out");
    if (confirm) {
      logout();
      return navigate("/auth");
    }
  };
  const linkClass = ({ isActive = false }) =>
    isActive
      ? "text-white bg-black hover:bg-gray-900 hover:text-white rounded-md px-3 py-2"
      : "text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-2";
  return (
    <nav className="bg-indigo-700 border-b border-indigo-500">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">
            {/* <!-- Logo --> */}
            <NavLink className="flex flex-shrink-0 items-center mr-4" to="/">
              {/* <img className="h-10 w-auto" src={LogoImage} alt="React Jobs" /> */}
              <span className="hidden md:block text-white text-2xl font-bold ml-2">
                Employee Leave Management System
              </span>
            </NavLink>
            <div className="md:ml-auto">
              <div className="flex space-x-2">
                <NavLink to="/user/userDashboard" className={linkClass}>
                  LEAVES
                </NavLink>
                <NavLink to="/user/apply-leave" className={linkClass}>
                  APPLY LEAVE
                </NavLink>
                <NavLink to="/user/update-password" className={linkClass}>
                  UPDATE PASSWORD
                </NavLink>

                <div
                  className="
                  text-white
                  bg-violet-900
                  rounded-md
                  px-3
                  py-2"
                >
                  {user.username}
                </div>
                <button
                  onClick={handleLogout}
                  className="
                  text-white
                  bg-red-900
                  rounded-md
                  px-3
                  py-2"
                >
                  {" "}
                  LOG OUT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default UserHeader;
