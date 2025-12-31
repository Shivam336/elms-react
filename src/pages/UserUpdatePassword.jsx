import React from "react";

import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { AuthContext } from "../AuthProvider";

const UserUpdatePassword = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const updatePasswordFunction = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/elmsModule/user/updatePassword`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          currentPassword: currentPassword,
          newPassword: newPassword,
        }),
      });

      if ((await res.text()) > 0) {
        alert("Password Updated");
        localStorage.clear();
        return navigate("/auth");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Invalid credentials or server error");
    }
  };
  return (
    <div>
      <section className="bg-indigo-50">
        <div className="container m-auto max-w-2xl py-24">
          <div className="bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0">
            <form onSubmit={updatePasswordFunction}>
              <h2 className="text-3xl text-center font-semibold mb-6">
                UPDATE PASSWORD
              </h2>

              <div className="mb-4">
                <label
                  htmlFor="username"
                  className="block text-gray-700 font-bold mb-2"
                >
                  CURRENT PASSWORD
                </label>
                <input
                  type="password"
                  id="currentPassword"
                  name="currentPassword"
                  className="border rounded w-full py-2 px-3"
                  placeholder="currentPassword password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="password"
                  className="block text-gray-700 font-bold mb-2"
                >
                  NEW PASSWORD
                </label>
                <input
                  type="password"
                  id="newPassword"
                  name="newPassword"
                  className="border rounded w-full py-2 px-3"
                  placeholder="new newPassword"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div>
                <button
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline"
                  type="submit"
                >
                  UPDATE PASSWORD
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UserUpdatePassword;
