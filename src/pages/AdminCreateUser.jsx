import React from "react";

import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { AuthContext } from "../AuthProvider";

const AdminCreateUser = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const createUserFunction = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/elmsModule/admin/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          elms_employee_username: username,
          elms_employee_password: password,
        }),
      });

      alert(await res.text());
      return navigate("/admin/adminDashboard");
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
            <form onSubmit={createUserFunction}>
              <h2 className="text-3xl text-center font-semibold mb-6">
                CREATE EMPLOYEE
              </h2>

              <div className="mb-4">
                <label
                  htmlFor="username"
                  className="block text-gray-700 font-bold mb-2"
                >
                  USERNAME
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="border rounded w-full py-2 px-3"
                  placeholder="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="password"
                  className="block text-gray-700 font-bold mb-2"
                >
                  PASSWORD
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="border rounded w-full py-2 px-3"
                  placeholder="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div>
                <button
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline"
                  type="submit"
                >
                  ADD
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminCreateUser;
