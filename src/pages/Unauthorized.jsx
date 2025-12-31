import React from "react";
import { NavLink } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-700 to-purple-700">
      <div className="bg-white shadow-lg rounded-lg p-10 text-center max-w-md">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <svg
            className="w-20 h-20 text-red-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Unauthorized Access
        </h1>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          Sorry, you don’t have permission to view this page. Please contact
          your administrator if you believe this is a mistake.
        </p>

        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <NavLink
            to="/"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-800 transition"
          >
            Go Home
          </NavLink>
          <NavLink
            to="/auth"
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition"
          >
            Login
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
