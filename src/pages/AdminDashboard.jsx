import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../AuthProvider";
// Dummy data (1000 records)
// const dataGetForLeaveFromDb = Array.from({ length: 1000 }, (_, i) => ({
//   leaveId: i,
//   leaveType: i,
//   leaveDescription:
//     "Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore, iure quas iste similique cupiditate delectus doloribus aspernatur praesentium fugit error doloremque sed unde, natus facilis repellendus deleniti eligendi temporibus. Nulla.",
//   startDate: i,
//   endDate: i,
//   status: i,
//   noOfDays: i,
// }));

// const totalPages = Math.ceil(dataGetForLeaveFromDb.length / 10);

const AdminDashboard = () => {
  console.log(localStorage.token);
  const [activePageButton, setActivePageButton] = useState(0);
  const [dataGetForLeaveFromDb, setDataGetForLeaveFromDb] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  useEffect(() => {
    const fetchLeaveData = async () => {
      try {
        const res = await fetch(`/api/elmsModule/admin/fetchPendingLeave`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Data fetching failed");
        }

        const data = await res.json(); // 👈 parse JSON body
        console.log("Backend response:", data);

        setDataGetForLeaveFromDb(
          data.map((item) => ({
            leaveId: item.leave_id,
            elms_employee_username: item.elms_employee_username,
            leaveType: item.leave_type,
            leaveDescription: item.leave_description,
            startDate: item.start_date.split("T")[0],
            endDate: item.end_date.split("T")[0],
            status: item.status,
            noOfDays: item.no_of_days,
          }))
        );

        //setTotalPages(Math.ceil(data.length / 10));
        setTotalPages(Math.max(1, Math.ceil(data.length / 10)));

        // if (data.token) {
        //   localStorage.setItem("token", data.token);
        // }

        //console.log(localStorage.token);
        //return navigate("/user/userDashboard");
      } catch (err) {
        console.error("Error:", err);
        alert("Data can not be reterived");
      }
    };

    fetchLeaveData();
  }, []);

  // Helper to render compressed pagination
  const renderPageButtons = () => {
    let buttons = [];

    for (let i = 0; i < totalPages; i++) {
      if (
        i === 0 || // always show first
        i === totalPages - 1 || // always show last
        (i >= activePageButton - 2 && i <= activePageButton + 2) // show range around active
      ) {
        buttons.push(
          <button
            key={i}
            className={`mr-2 px-3 py-1 rounded ${
              activePageButton === i
                ? "bg-indigo-600 text-white"
                : "bg-gray-200"
            }`}
            onClick={() => setActivePageButton(i)}
          >
            {i + 1}
          </button>
        );
      } else if (i === activePageButton - 3 || i === activePageButton + 3) {
        buttons.push(
          <span key={i} className="mr-2 px-3 py-1">
            ...
          </span>
        );
      }
    }

    return buttons;
  };

  const approveLeaveFun = async (currentLeaveId) => {
    try {
      const res = await fetch(
        `/api/elmsModule/admin/approveLeave/${currentLeaveId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      let data = await res.text();

      if (data > 0) {
        setDataGetForLeaveFromDb((prev) => {
          const updated = prev.filter(
            (leave) => leave.leaveId != currentLeaveId
          );
          setTotalPages(Math.max(1, Math.ceil(updated.length / 10)));
          return updated;
        });
      }

      //alert(await res.text());
      //return navigate("/admin/adminDashboard");
    } catch (err) {
      console.error("Error:", err);
      alert("Invalid credentials or server error");
    }
  };

  const rejectLeaveFun = async (currentLeaveId) => {
    try {
      const res = await fetch(
        `/api/elmsModule/admin/rejectLeave/${currentLeaveId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.token}`,
          },
        }
      );

      let data = await res.text();

      if (data > 0) {
        setDataGetForLeaveFromDb((prev) => {
          const updated = prev.filter(
            (leave) => leave.leaveId != currentLeaveId
          );
          setTotalPages(Math.max(1, Math.ceil(updated.length / 10)));
          return updated;
        });
      }

      //alert(await res.text());
      //return navigate("/admin/adminDashboard");
    } catch (err) {
      console.error("Error:", err);
      alert("Invalid credentials or server error");
    }
  };

  return (
    <div>
      {/* Navigation Controls */}
      <div className="flex justify-center mt-4 space-x-2">
        <button
          disabled={activePageButton === 0}
          onClick={() => setActivePageButton(0)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          First
        </button>
        <button
          disabled={activePageButton === 0}
          onClick={() => setActivePageButton(activePageButton - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Previous
        </button>

        {renderPageButtons()}

        <button
          disabled={activePageButton === totalPages - 1}
          onClick={() => setActivePageButton(activePageButton + 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
        <button
          disabled={activePageButton === totalPages - 1}
          onClick={() => setActivePageButton(totalPages - 1)}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Last
        </button>
      </div>

      {/* Table */}
      <div className="flex justify-center mt-4 space-x-2 mt-10 mb-10 mx-10">
        <table className="table-fixed border-collapse border border-slate-400 w-full">
          <thead className="bg-indigo-700 text-white">
            <tr>
              <th className="border border-slate-300 w-20 ">LEAVE ID</th>
              <th className="border border-slate-300 w-20 ">APPLIED BY</th>
              <th className="border border-slate-300 w-32">LEAVE TYPE</th>
              <th className="border border-slate-300 w-64">
                LEAVE DESCRIPTION
              </th>
              <th className="border border-slate-300 w-40">START DATE</th>
              <th className="border border-slate-300 w-40">END DATE</th>
              <th className="border border-slate-300 w-40">DAYS</th>
              <th className="border border-slate-300 w-32">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {dataGetForLeaveFromDb
              .slice(activePageButton * 10, (activePageButton + 1) * 10)
              .map((row) => (
                <tr key={row.leaveId}>
                  <td className="border border-slate-300 text-center">
                    {row.leaveId}
                  </td>
                  <td className="border border-slate-300 text-center">
                    {row.elms_employee_username}
                  </td>
                  <td className="border border-slate-300 text-center">
                    {row.leaveType}
                  </td>
                  <td className="border border-slate-300 text-left">
                    {row.leaveDescription}
                  </td>
                  <td className="border border-slate-300 text-center">
                    {row.startDate}
                  </td>
                  <td className="border border-slate-300 text-center">
                    {row.endDate}
                  </td>
                  <td className="border border-slate-300 text-center">
                    {row.noOfDays}
                  </td>
                  <td className="border border-slate-300 text-center">
                    {row.status == "PENDING" && (
                      <div className="flex justify-center gap-3">
                        <button
                          className="bg-green-500 hover:bg-green-600 text-white font-semibold py-1 px-3 rounded-lg shadow-md transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-400"
                          type="button"
                          onClick={() => {
                            approveLeaveFun(row.leaveId);
                          }}
                        >
                          A
                        </button>
                        <button
                          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-3 rounded-lg shadow-md transition duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-red-400"
                          type="button"
                          onClick={() => {
                            rejectLeaveFun(row.leaveId);
                          }}
                        >
                          R
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminDashboard;
