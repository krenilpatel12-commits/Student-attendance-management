import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Student = () => {
  const navigate = useNavigate();

  const [student, setStudent_data] = useState({
    name: "",
    email: "",
    phone_no: "",
    id: "",
    attandance: {},
  });

  const location = useLocation();
  const st_id = location.state;

  const start = "20/1/2025";
  const end = "30/1/2025";
  const today = new Date();
const todayDate = `${today.getDate()}/${today.getMonth() + 1}`;
console.log("Today's Date:", todayDate);
console.log("Attendance:", student.attandance);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${import.meta.env.VITE_API_URL}/Student?std_id=${st_id.id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          window.alert("Invalid session. Please login again.");
          navigate("/");
          throw new Error("Authentication Error");
        }
        return response.json();
      })
      .then((data) => {
        setStudent_data(data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  const parse = (date) => {
    const [day, month] = date.split("/").map(Number);
    return new Date(2025, month - 1, day);
  };

  const attendancePercentage = () => {
  let totalDays = 0;
  let presentDays = 0;

  Object.values(student.attandance || {}).forEach((records) => {
    totalDays += Object.keys(records).length;

    presentDays += Object.values(records).filter(
      (status) => status === "P"
    ).length;
  });

  if (totalDays === 0) return 0;

  return ((presentDays / totalDays) * 100).toFixed(1);
};
const getSubjectStats = () => {
  const stats = [];

  Object.entries(student.attandance || {}).forEach(([subject, records]) => {
    const total = Object.keys(records).length;
    const present = Object.values(records).filter(
      (status) => status === "P"
    ).length;
    const absent = total - present;
    const percentage = total === 0 ? 0 : ((present / total) * 100).toFixed(1);

    stats.push({
      subject,
      present,
      absent,
      percentage,
    });
  });

  return stats;
};

  return (
    <div className="min-h-screen flex flex-col items-center p-6">

      

      {/* Attendance Card */}
<div className="flex justify-center mt-10 w-full">

        <div className="bg-[#111827]/70 backdrop-blur-md border border-gray-700 rounded-3xl p-12 text-center shadow-xl w-full max-w-2xl">
  <h3 className="text-2xl text-gray-400">
    Overall Attendance
  </h3>

  <h1
  className={`text-8xl font-bold mt-6 ${
    attendancePercentage(start, end) >= 75
      ? "text-green-500"
      : attendancePercentage(start, end) >= 50
      ? "text-yellow-500"
      : "text-red-500"
  }`}
>
  {attendancePercentage()}%
</h1>
</div>
      </div>

      {/* Student Information */}
      <div className="mt-12 w-full max-w-3xl">
        <h2 className="text-2xl font-semibold mb-4 text-white">
          📋 Student Information
        </h2>

        <table className="w-full border-collapse overflow-hidden rounded-xl shadow-lg">
          <tbody>

            <tr>
              <td className="border border-gray-700 bg-[#111827] p-4 font-semibold">
                Name
              </td>
              <td className="border border-gray-700 bg-[#1F2937] p-4 text-gray-300">
                {student.name}
              </td>
            </tr>

            <tr>
              <td className="border border-gray-700 bg-[#111827] p-4 font-semibold">
                Student ID
              </td>
              <td className="border border-gray-700 bg-[#1F2937] p-4 text-gray-300">
                {student.id}
              </td>
            </tr>
            

          </tbody>
        </table>
      </div>
      <div className="mt-8 bg-[#111827] border border-gray-700 rounded-xl p-4 text-center">
  <h2 className="text-xl font-bold text-white">
    📅 Today: {new Date().toLocaleDateString("en-GB")}
  </h2>
</div>
      {/* Subject Attendance Overview */}
<div className="mt-12 w-full max-w-6xl">
 

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {Object.entries(student.attandance || {})
  .filter(([subject, records]) => records[todayDate])
  .map(([subject, records]) => {
       const latestStatus = records[todayDate];

        return (
          <div
            key={subject}
className={`rounded-2xl p-6 shadow-lg border transition-all duration-300 hover:scale-105 ${
  latestStatus === "P"
    ? "bg-[#111827] border-green-500"
    : "bg-[#111827] border-red-500"
}`}
          >
            <h3 className="text-2xl font-bold text-white">
    {subject}
</h3>

<div className="mt-6">

<p
className={`text-2xl font-bold ${
latestStatus === "P"
? "text-green-400"
: "text-red-400"
}`}
>

{latestStatus === "P"
? "🟢 PRESENT"
: "🔴 ABSENT"}

</p>

</div>
          </div>
        );
      }
    )}
  </div>
</div>

      {/* Logout Button */}
      <Link
        to={"/"}
        className="bg-red-600 hover:bg-red-700 transition-all duration-300 mt-10 px-8 py-3 text-white rounded-xl font-bold shadow-md"
      >
        🚪 Log Out
      </Link>
    </div>
  );
};

export default Student;
