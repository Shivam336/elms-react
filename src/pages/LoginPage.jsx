import React from "react";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import { AuthContext } from "../AuthProvider";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  // const loginFunction = (e) => {
  //   e.preventDefault();

  //   const fetchLogin = async () => {
  //     try {
  //       const res = await fetch(`/api/elmsModule/auth/login`, {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           elms_employee_username: username,
  //           elms_employee_password: password,
  //         }),
  //       });

  //       if (!res.ok) {
  //         throw new Error("Login failed");
  //       } else {
  //         const data = await res.json(); // 👈 parse JSON body
  //         console.log("Backend response:", data);

  //         if (data.token) {
  //           localStorage.setItem("token", data.token);

  //           const decoded = jwtDecode(data.token);

  //           console.log(localStorage.token);

  //           let roleList = decoded.role.map((ele) => {
  //             return ele.authority;
  //           });

  //           if (roleList.includes("ROLE_ADMIN"))
  //             return navigate("/admin/adminDashboard");
  //           else if (roleList.includes("ROLE_USER"))
  //             return navigate("/user/userDashboard");
  //         }
  //       }
  //     } catch (err) {
  //       console.error("Error:", err);
  //       alert("Invalid credentials or server error");
  //     }
  //   };

  //   fetchLogin();
  //   // return navigate("/user/userDashboard");
  // };

  const loginFunction = (e) => {
    e.preventDefault();

    const fetchLogin = async () => {
      try {
        const res = await fetch(`/api/elmsModule/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            elms_employee_username: username,
            elms_employee_password: password,
          }),
        });

        if (!res.ok) throw new Error("Login failed");

        const data = await res.json();
        if (data.token) {
          login(data.token); // 👈 context handles decoding + storage

          // Navigate based on role
          const decodedRole = JSON.parse(atob(data.token.split(".")[1])).role;
          const roleList = Array.isArray(decodedRole)
            ? decodedRole.map((ele) => ele.authority || ele)
            : [decodedRole];

          if (roleList.includes("ROLE_ADMIN")) {
            navigate("/admin/adminDashboard");
          } else if (roleList.includes("ROLE_USER")) {
            navigate("/user/userDashboard");
          }
        }
      } catch (err) {
        console.error("Error:", err);
        alert("Invalid credentials or server error");
      }
    };

    fetchLogin();
  };

  return (
    <div>
      <section className="bg-indigo-50">
        <div className="container m-auto max-w-2xl py-24">
          <div className="bg-white px-6 py-8 mb-4 shadow-md rounded-md border m-4 md:m-0">
            <form onSubmit={loginFunction}>
              <h2 className="text-3xl text-center font-semibold mb-6">
                LOGIN ELMS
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
                  LOGIN
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoginPage;
