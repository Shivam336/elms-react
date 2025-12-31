import React from "react";
import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthProvider";
const UserApplyLeave = () => {
  const [leaveType, setLeaveType] = useState("Earned Leave");
  const [leaveDescription, setLeaveDescription] = useState("Test");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [noOfDays, setNoOfDays] = useState("");
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = end - start;
      const diffDays = diffTime / (1000 * 60 * 60 * 24) + 1;
      setNoOfDays(diffDays > 0 ? diffDays : 0);
    }
  }, [startDate, endDate]);

  const applyJobFunction = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/elmsModule/user/applyLeave`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          leave_type: leaveType,
          leave_description: leaveDescription,
          start_date: `${startDate}T00:00:00`,
          end_date: `${endDate}T00:00:00`,
          no_of_days: noOfDays,
          status: "PENDING",
          elms_employee_username: `${user.username}`,
        }),
      });

      alert(await res.text());
      return navigate("/user/userDashboard");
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
            <form onSubmit={applyJobFunction}>
              <h2 className="text-3xl text-center font-semibold mb-6">
                APPLY FOR LEAVE
              </h2>

              <div className="mb-4">
                <label
                  htmlFor="leaveType"
                  className="block text-gray-700 font-bold mb-2"
                >
                  Leave Type
                </label>
                <select
                  id="leaveType"
                  name="leaveType"
                  className="border rounded w-full py-2 px-3"
                  required
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value)}
                >
                  <option value="Earned Leave">Earned Leave</option>
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Flexi Leave">Flexi Leave</option>
                </select>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="leaveDescription"
                  className="block text-gray-700 font-bold mb-2"
                >
                  Leave Description
                </label>
                <textarea
                  required
                  id="leaveDescription"
                  name="leaveDescription"
                  className="border rounded w-full py-2 px-3"
                  rows="4"
                  placeholder="Add Leave Description"
                  value={leaveDescription}
                  onChange={(e) => setLeaveDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="startDate"
                  className="block text-gray-700 font-bold mb-2"
                >
                  Start Date
                </label>
                <input
                  required
                  type="date"
                  id="startDate"
                  name="startDate"
                  className="border rounded w-full py-2 px-3"
                  placeholder="Start Date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="endDate"
                  className="block text-gray-700 font-bold mb-2"
                >
                  End Date
                </label>
                <input
                  required
                  type="date"
                  id="endDate"
                  name="endDate"
                  className="border rounded w-full py-2 px-3"
                  placeholder="End Date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate || new Date().toISOString().split("T")[0]}
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="noOfDays"
                  className="block text-gray-700 font-bold mb-2"
                >
                  Number of Days
                </label>

                <input
                  disabled
                  type="text"
                  id="noOfDays"
                  name="noOfDays"
                  className="border rounded w-full py-2 px-3"
                  placeholder="Number of Days"
                  value={noOfDays}
                />
              </div>

              <div>
                <button
                  className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline"
                  type="submit"
                >
                  SUBMIT
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UserApplyLeave;
