import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Tooltip } from "react-tooltip";

const Teacher = () => {
  const navigate = useNavigate();
  const today = new Date();
  const todayDate = `${today.getDate()}/${today.getMonth() + 1}`;

  const [tooltip, settooltip] = useState(true);
  const [date_arr, setDate_arr] = useState([]);
  const checkboxRef = useRef([]);
  const [student_count, set_count] = useState(0);
  const [subject, setSubject] = useState("ML");
  const [category, setCategory] = useState("Theory");
  const [student_detail, setStudent_detail] = useState([
    {
      name: "",
      id: "",
      attandance: {},
    },
  ]);
  console.log(student_detail);

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch(`${import.meta.env.VITE_API_URL}/Teacher`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          window.alert("error in authentication not a valid jwt token");
          navigate("/");
          throw new Error("authenticaion error");
        } else {
          return response.json();
        }
      })
      .then((data) => {
        if (data.message) {
          window.alert(data.message);
        }
        setStudent_detail(
  data.map((item) => ({
    ...item,
    attandance: item.attandance || {},
  }))
);
        set_count(data.length);
      });
  }, []);
  


const start_date = `1/${today.getMonth() + 1}/${today.getFullYear()}`;

const current_date = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;

  const handledelete = () => {
    const deleted_item = [];
    checkboxRef.current.forEach((element) => {
      element.checked ? deleted_item.push(element.name) : null;
    });
    const token = localStorage.getItem("token");
    fetch(`${import.meta.env.VITE_API_URL}/Teacher`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(deleted_item),
    }).then((response) => {
      if (response) {
        window.alert("selected items deleted sucessfully");
        window.location.reload();
      }
    });

    console.log(deleted_item);

    return null;
  };
  const parse_date = (date_str) => {
    const [day, month, year] = date_str.split("/").map(Number);
    return new Date(year, month - 1, day);
  };

  const genarate_date_array = (start_date, end_date) => {
    const start = parse_date(start_date);
    const end = parse_date(end_date);
    const arr = [];
    for (let dt = new Date(start); dt <= end; dt.setDate(dt.getDate() + 1)) {
      const date = dt.getDate();
      const month = dt.getMonth();
      arr.push(`${date}/${month + 1}`);
    }

    return setDate_arr(arr);
  };

  const handleChange = (e) => {
  const id = e.target.id;
  const date = e.target.name;
  const status = e.target.value;

  setStudent_detail((prev) =>
    prev.map((item) =>
      item.id === id
        ? {
            ...item,
            attandance: {
              ...item.attandance,
              [subject]: {
                ...(item.attandance?.[subject] || {}),
                [date]: status,
              },
            },
          }
        : item
    )
  );
};
  const handleUpdate = () => {
    const token = localStorage.getItem("token");
    console.log(JSON.stringify(student_detail, null, 2));
    console.log(
  JSON.stringify(
    student_detail.map((item) => ({
      id: item.id,
      attandance: item.attandance,
    })),
    null,
    2
  )
);
    fetch(`${import.meta.env.VITE_API_URL}/Teacher`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(
        student_detail.map((item) => ({
          id: item.id,
          attandance: item.attandance,
        }))
      ),
    })
      .then((response) => {
        response ? window.alert("updated to DB sucessfully") : null;
      })
      .catch((err) => {
        window.alert(`an error occured in server side ${err}`);
      });
  };
  const getAttendanceSummary = (attendance) => {
  const subjectAttendance = attendance?.[subject] || {};

  let present = 0;
  let absent = 0;

  Object.values(subjectAttendance).forEach((status) => {
    if (status === "P") present++;
    if (status === "A") absent++;
  });

  const total = present + absent;

  return {
    present,
    absent,
    percentage: total === 0 ? 0 : Math.round((present / total) * 100),
  };
};
  useEffect(() => {
    genarate_date_array(start_date, current_date);
  }, [start_date, current_date]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white p-4 flex justify-center">
      <div className="w-full max-w-7xl">
<div className="text-center mb-6">
  <h1 className="text-4xl font-bold">👨‍🏫 Teacher Dashboard</h1>

  <p className="text-gray-400 mt-2">
    Manage students and attendance records
  </p>

  <div className="mt-4">
  <p className="text-lg text-blue-400 font-semibold">
    📅 Today: {today.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}
  </p>
</div>
</div>
<div className="mt-6 flex justify-center gap-6">

  <button
    onClick={() => {
      setCategory("Theory");
      setSubject("CN");
    }}
    className={`px-8 py-4 rounded-xl transition-all duration-300 font-bold
    ${
      category === "Theory"
        ? "bg-blue-600 scale-105"
        : "bg-gray-700 hover:bg-gray-600"
    }`}
  >
    📘 Theory Subjects
  </button>

  <button
    onClick={() => {
      setCategory("Lab");
      setSubject("ML Lab");
    }}
    className={`px-8 py-4 rounded-xl transition-all duration-300 font-bold
    ${
      category === "Lab"
        ? "bg-green-600 scale-105"
        : "bg-gray-700 hover:bg-gray-600"
    }`}
  >
    🧪 Laboratory Subjects
  </button>

</div>
<div className="mt-6 mb-6 text-center">

<label className="mr-3 font-semibold">
  Subject :
</label>

<select
  value={subject}
  onChange={(e) => setSubject(e.target.value)}
  className="bg-gray-800 text-white p-2 rounded-lg border border-gray-600"
>

{category === "Theory" ? (
  <>
    <option value="ML">ML</option>
    <option value="CN">CN</option>
    <option value="SP">SP</option>
    <option value="CAO">CAO</option>
    <option value="AJ">AJ</option>
  </>
) : (
  <>
    <option value="ML Lab">ML Lab</option>
    <option value="CN Lab">CN Lab</option>
    <option value="CAO Lab">CAO Lab</option>
    <option value="AJ Lab">AJ Lab</option>
    <option value="SP Lab">SP Lab</option>
    <option value="CP-1 Lab">CP-1 Lab</option>
  </>
)}

</select>

</div>

<p className="text-green-400 font-semibold mb-4 text-center">
  Currently taking attendance for: {subject}
</p>

<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
  <div className="bg-blue-600 rounded-2xl p-5 shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
    <h3 className="text-sm opacity-80">👨‍🎓 Total Students</h3>
    <p className="text-3xl font-bold">{student_count}</p>
  </div>

  <div className="bg-green-600 rounded-2xl p-5 shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
    <h3 className="text-sm opacity-80">📅 Attendance Dates</h3>
    <p className="text-3xl font-bold">{date_arr.length}</p>
  </div>

  <div className="bg-purple-600 rounded-2xl p-5 shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
    <h3 className="text-sm opacity-80">⚡ Status</h3>
    <p className="text-xl font-bold">Active</p>
  </div>
</div>
      <div className="flex flex-wrap gap-4 mt-12 mb-8 justify-center">
        <Link
          to={"/AddStudent"}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-white font-bold shadow-lg transition-all"
        >
          Add Student
        </Link>
        <button
          onClick={handleUpdate}
         className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl text-white font-bold shadow-lg transition-all"
        >
          Update Attandance
        </button>
      </div>
    
      <button
        onClick={handledelete}
        className="bg-red-600 hover:bg-red-700 self-start  ml-0  mt-6 cursor-pointer text-white rounded-xl p-2 font-bold"
      >
        Delete selected Students
      </button>
      <h1 className="text-l mb-4 text-gray-400 font-semibold mt-2 self-start">
        List of all students
      </h1>
      <div className="flex flex-row  items-center w-full">
        {student_detail.length == 0 ? (
          "No student added yet !"
        ) : (
          <div className="flex flex-row border-[1.5px] bg-[#50505042] border-gray-500 overflow-scroll  rounded-2xl sm:overflow-hidden w-full justify-start ">
            <table className="border-collapse    w-fit self-start">
              <thead>
<tr className="bg-blue-600">
  <th className="p-2 w-fit">Select</th>
  <th className="p-2 w-fit">S.no</th>
  <th className="p-2 w-fit">Student_id</th>
  <th className="p-2 hidden sm:block w-fit">Name</th>

  <th className="p-2 text-green-300">Present</th>
  <th className="p-2 text-red-300">Absent</th>
  <th className="p-2 text-yellow-300">%</th>
</tr>
              </thead>
              <tbody>
                {student_detail.map((item, index) => (
                  <tr key={index}>
                    <td className="p-2 w-fit">
                      <input
                        ref={(el) => (checkboxRef.current[index] = el)}
                        name={item.id}
                        type="checkbox"
                        className="accent-red-600"
                      />
                    </td>
                    <td className="p-2 w-fit">{index + 1}</td>
                    <td className="p-2 w-fit">{item.id}</td>
                    <td className="p-2 hidden sm:block w-fit">{item.name}</td>
                    {(() => {
  const summary = getAttendanceSummary(item.attandance);

  return (
    <>
      <td className="p-2 text-green-400 font-bold">
        {summary.present}
      </td>

      <td className="p-2 text-red-400 font-bold">
        {summary.absent}
      </td>

      <td
        className={`p-2 font-bold ${
          summary.percentage >= 75
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {summary.percentage}%
      </td>
    </>
  );
})()}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="overflow-x-scroll scrollbar-thin scrollbar-track-black  ">
              <table data-tooltip-id="table_tooltip" className="">
                <thead>
                  <tr className="bg-[#323232]  ">
                    {date_arr.map((item, index) => (
  <th
    key={index}
    className={`p-2 w-fit transition-all duration-300 ${
      item === todayDate
        ? "bg-green-600 text-white font-bold"
        : "bg-[#323232] text-white"
    }`}
  >
    {item}
  </th>
))}
                  </tr>
                </thead>
                <tbody>
                  {student_detail.map((item, index) => (
                    <tr
  key={index}
  className="hover:bg-slate-700/40 transition-all duration-200"
>
                      {date_arr.map((date, ind) => (
                        <td className="  p-2 w-6 sm:w-fit" key={ind}>
                          <select
  id={item.id}
  name={date}
  value={item.attandance?.[subject]?.[date] || "NE"}
  onChange={handleChange}
  className={`w-14 h-9 rounded-md text-center text-sm font-semibold border-none outline-none transition-all ${
    item.attandance?.[subject]?.[date] === "P"
      ? "bg-green-600 text-white"
      : item.attandance?.[subject]?.[date] === "A"
      ? "bg-red-600 text-white"
      : "bg-gray-700 text-white"
  }`}
>
  <option value="NE">NE</option>
  <option value="P">P</option>
  <option value="A">A</option>
</select>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <Tooltip
                id="table_tooltip"
                delayShow={1000}
                float
                isOpen={tooltip}
                content="Click on the text to edit attandance status"
              />
            </div>
          </div>
        )}
      </div>

      <Link
  to={"/"}
  className="bg-red-600 hover:bg-red-700 mt-6 cursor-pointer w-full sm:w-fit self-center text-white rounded-xl p-2 pl-4 pr-4 font-bold shadow-lg"
>
  🚪 Log out
</Link>
    </div>
    </div>
  );
};

export default Teacher;
