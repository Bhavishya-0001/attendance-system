import { useState } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
} from "firebase/firestore";

function Dashboard() {
  const attendanceOpen =
    localStorage.getItem("attendanceOpen");

  const teacherName =
    localStorage.getItem("teacherName");

  const subjectName =
    localStorage.getItem("subjectName");

  const [sapId, setSapId] =
    useState("");

  const [attendanceMarked, setAttendanceMarked] =
    useState(false);

  const [studentName] =
    useState("Student");

  const [studentSection] =
    useState("BCA-A");

  const attendanceCollection =
    collection(db, "attendance");

  if (attendanceOpen !== "true") {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center text-5xl font-bold text-center p-10">
        No Active Attendance ❌
      </div>
    );
  }

  const markAttendance = async () => {
    if (!sapId) {
      alert("Enter SAP ID");
      return;
    }

    await addDoc(attendanceCollection, {
      sapId: sapId,
      teacher: teacherName,
      subject: subjectName,
      section: studentSection,
      status: "Present",
      time: new Date().toString(),
    });

    setAttendanceMarked(true);

    alert(
      "Attendance Marked Successfully ✅"
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 p-10 text-white">

      <h1 className="text-6xl font-bold text-center mb-10">
        Student Dashboard
      </h1>

      <div className="max-w-4xl mx-auto space-y-6">

        <div className="bg-gray-900 p-6 rounded-2xl">
          <h2 className="text-3xl font-bold mb-4">
            Student Profile
          </h2>

          <p className="text-xl">
            Name: {studentName}
          </p>

          <p className="text-xl">
            SAP ID: {sapId || "Not Entered"}
          </p>

          <p className="text-xl">
            Section: {studentSection}
          </p>
        </div>

        <div className="bg-gray-900 p-8 rounded-2xl">

          <h2 className="text-4xl font-bold mb-6">
            Active Class
          </h2>

          <div className="space-y-4 text-xl mb-8">

            <p>
              Teacher: {teacherName}
            </p>

            <p>
              Subject: {subjectName}
            </p>

            <p>
              Attendance Window:
              5 Minutes
            </p>

            <p className="text-green-400 font-bold">
              Attendance Open ✅
            </p>

          </div>

          <input
            type="text"
            placeholder="Enter SAP ID"
            value={sapId}
            onChange={(e) =>
              setSapId(e.target.value)
            }
            className="w-full bg-black border border-gray-700 p-4 rounded-xl mb-6 text-white"
          />

          <button
            disabled={attendanceMarked}
            onClick={markAttendance}
            className={
              attendanceMarked
                ? "bg-gray-700 py-3 rounded-xl w-full text-xl"
                : "bg-green-500 hover:bg-green-600 py-3 rounded-xl w-full text-xl"
            }
          >
            {attendanceMarked
              ? "Attendance Submitted ✅"
              : "Mark Attendance"}
          </button>

        </div>

        <div className="bg-gray-900 p-6 rounded-2xl">

          <h2 className="text-3xl font-bold mb-4">
            Attendance History
          </h2>

          <div className="bg-black p-4 rounded-xl">
            No Records Yet
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;