import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [user, setUser] = useState("Student");
  const [load, setLoad] = useState(false);
  const [count, setCount] = useState(30);
  const [showpassword, setShowpassword] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(import.meta.env.VITE_API_URL, {
      method: "GET",
    })
      .then((res) => {
        setLoad(res);
      })
      .catch((err) => {
        console.log(`error occured in the backend${err}`);
      });
    if (!load) {
      if (count <= 0) {
        return;
      }
      const interval = setInterval(() => {
        setCount((perv) => perv - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [count]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const id = data.get("userid");
    const password = data.get("password");
    console.log("executed");
    console.log(JSON.stringify({ hello: "hello" }));
console.log("API URL:", import.meta.env.VITE_API_URL);

   fetch(import.meta.env.VITE_API_URL, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id,
    password,
    user,
  }),
})
.then(async (response) => {
    const data = await response.json();

    console.log("STATUS:", response.status);
    console.log("SERVER RESPONSE:", data);

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
})
.then((permission) => {
    console.log("LOGIN SUCCESS:", permission);

    localStorage.setItem("token", permission.token);
    navigate(`/${user}`, { state: { id } });
})
.catch((err) => {
    console.error(err);
    alert(err.message);
});

  };

  return (
    <>
  {load ? (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-900 to-black p-4">
      <div className="bg-[#111827] border border-gray-700 rounded-3xl shadow-2xl p-8 w-full max-w-md">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-3">
            🎓 Student Attendance
          </h1>

          <p className="text-gray-400">
            Manage attendance and track student records
          </p>
        </div>

        <div className="flex bg-[#1F2937] rounded-xl p-1 mb-8">
          <button
            className={`flex-1 p-3 rounded-lg font-semibold transition-all ${
              user === "Student"
                ? "bg-blue-600 text-white"
                : "text-gray-400"
            }`}
            onClick={() => {
              setUser("Student");
              document.getElementById("loginform").reset();
            }}
          >
            👨‍🎓 Student
          </button>

          <button
            className={`flex-1 p-3 rounded-lg font-semibold transition-all ${
              user === "Teacher"
                ? "bg-blue-600 text-white"
                : "text-gray-400"
            }`}
            onClick={() => {
              setUser("Teacher");
              document.getElementById("loginform").reset();
            }}
          >
            👨‍🏫 Teacher
          </button>
        </div>

        <h2 className="text-center text-white text-xl font-semibold mb-6">
          Login as {user}
        </h2>

        <form
          id="loginform"
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <div>
            <label className="text-gray-300 block mb-2">
              {user} ID
            </label>

            <input
              name="userid"
              type="text"
              placeholder={`Enter ${user} ID`}
              className="w-full bg-[#1F2937] border border-gray-600 rounded-xl p-3 text-white outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="relative">
            <label className="text-gray-300 block mb-2">
              Password
            </label>

            <input
              name="password"
              type={showpassword ? "password" : "text"}
              placeholder="Enter password"
              className="w-full bg-[#1F2937] border border-gray-600 rounded-xl p-3 text-white outline-none focus:border-blue-500"
              required
            />

            <button
              type="button"
              onClick={() => setShowpassword(!showpassword)}
              className="absolute right-4 top-[42px] text-gray-400"
            >
              {showpassword ? "👁️" : "🙈"}
            </button>
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition-all p-3 rounded-xl text-white font-bold mt-2"
          >
            Login →
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Student Attendance Management System
          </p>
        </div>

      </div>
    </div>
  ) : (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-[#111827] border border-gray-700 rounded-2xl p-8 text-center">
        <h2 className="text-white text-xl font-bold mb-3">
          Connecting to Server...
        </h2>

        <p className="text-gray-400 mb-2">
          Free hosting may take a few seconds to wake up.
        </p>

        <p className="text-blue-500 text-3xl font-bold">
          {count}
        </p>
      </div>
    </div>
  )}
</>
  );
};

export default Login;
