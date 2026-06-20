import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "../firebase";
import Dashboard from "./Dashboard";
import TeacherPanel from "./TeacherPanel";

function Login() {
  const [portal, setPortal] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const [loggedIn, setLoggedIn] =
    useState(false);

  const [teacherPanel, setTeacherPanel] =
    useState(false);

  const [teacherEmail, setTeacherEmail] =
    useState("");

  const teachers = [
    "deepak@college.com",
    "shikha@college.com",
    "pritpal@college.com",
    "shiv@college.com",
    "jaspreet@college.com",
    "hari@college.com",
  ];

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      setMessage(
        "Signup Successful ✅"
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  const login = async () => {
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      if (portal === "teacher") {
        if (teachers.includes(email)) {
          setTeacherEmail(email);
          setTeacherPanel(true);
        } else {
          setMessage(
            "Invalid Faculty Account ❌"
          );
        }
      } else {
        setLoggedIn(true);
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (teacherPanel) {
    return (
      <TeacherPanel
        teacherEmail={teacherEmail}
      />
    );
  }

  if (loggedIn) {
    return <Dashboard />;
  }

  if (portal === "") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">

        <div className="bg-white/10 backdrop-blur-lg border border-gray-700 p-10 rounded-3xl shadow-2xl text-center text-white w-[600px]">

          <h1 className="text-6xl font-bold mb-10">
            Cloud Attendance
          </h1>

          <button
            onClick={() =>
              setPortal("student")
            }
            className="bg-blue-500 hover:bg-blue-600 w-full py-4 rounded-xl text-2xl mb-4"
          >
            👨‍🎓 Student Portal
          </button>

          <button
            onClick={() =>
              setPortal("teacher")
            }
            className="bg-green-500 hover:bg-green-600 w-full py-4 rounded-xl text-2xl"
          >
            👨‍🏫 Faculty Portal
          </button>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 p-6">

      <div className="bg-white/10 backdrop-blur-lg border border-gray-700 p-10 rounded-3xl shadow-2xl w-[650px] text-white">

        <h1 className="text-6xl font-extrabold text-center mb-6">
          Cloud Attendance
        </h1>

        <p className="text-center text-gray-300 mb-8 text-2xl">
          {portal === "student"
            ? "Student Login"
            : "Faculty Login"}
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full bg-gray-900 border border-gray-700 p-4 rounded-xl mb-5 text-white text-lg"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full bg-gray-900 border border-gray-700 p-4 rounded-xl mb-6 text-white text-lg"
        />

        <div className="flex gap-4">

          {portal === "student" && (
            <button
              onClick={signup}
              className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl w-full text-xl"
            >
              Signup
            </button>
          )}

          <button
            onClick={login}
            className="bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl w-full text-xl"
          >
            Login
          </button>

        </div>

        {message && (
          <p className="text-center mt-6 text-green-400 font-semibold text-lg">
            {message}
          </p>
        )}

        <button
          onClick={() => {
            setPortal("");
            setMessage("");
          }}
          className="mt-6 bg-gray-700 hover:bg-gray-600 py-3 rounded-xl w-full"
        >
          ← Back
        </button>

      </div>

    </div>
  );
}

export default Login;