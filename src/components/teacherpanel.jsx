import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function TeacherPanel({ teacherEmail }) {
  const teacherData = {
    "deepak@college.com": {
      name: "Deepak Kumar",
      subject: "Java Development",
    },

    "shikha@college.com": {
      name: "Shikha Kamal",
      subject: "Python Programming",
    },

    "pritpal@college.com": {
      name: "Pritpal Singh",
      subject: "Competitive Coding",
    },

    "shiv@college.com": {
      name: "Shiv Kumar",
      subject: "Mathematics",
    },

    "jaspreet@college.com": {
      name: "Jaspreet Singh",
      subject: "Full Stack Development",
    },

    "hari@college.com": {
      name: "Hari Gobind Pathak",
      subject: "DSA Lab",
    },
  };

  const teacher = teacherData[teacherEmail];

  const [attendanceOpen, setAttendanceOpen] =
    useState(false);

  const [classRunning, setClassRunning] =
    useState(false);

  const [qrValue, setQrValue] =
    useState("");

  const startClass = () => {
   

    const qrData = {
      teacher: teacher.name,
      subject: teacher.subject,
      section: "BCA-A",
      time: Date.now(),
    };

    setQrValue(JSON.stringify(qrData));

    setAttendanceOpen(true);
    setClassRunning(true);

    localStorage.setItem(
      "attendanceOpen",
      "true"
    );

    localStorage.setItem(
      "classRunning",
      "true"
    );

    localStorage.setItem(
      "teacherName",
      teacher.name
    );

    localStorage.setItem(
      "subjectName",
      teacher.subject
    );

    alert(
      "Attendance Open For 5 Minutes"
    );

    setTimeout(() => {
      setAttendanceOpen(false);

      localStorage.setItem(
        "attendanceOpen",
        "false"
      );

      alert(
        "Attendance Closed"
      );
    }, 300000);

    setTimeout(() => {
      setClassRunning(false);

      localStorage.setItem(
        "classRunning",
        "false"
      );

      alert(
        "Class Ended"
      );
    }, 2400000);
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-6xl font-bold mb-10">
        Teacher Dashboard
      </h1>

      <div className="bg-gray-900 p-8 rounded-2xl max-w-2xl">
        <h2 className="text-4xl font-bold mb-6">
          {teacher.name}
        </h2>

        <div className="space-y-4 text-xl">
          <p>
            Subject: {teacher.subject}
          </p>

          <p>
            Section: BCA-A
          </p>

          <p>
            Attendance Window:
            5 Minutes
          </p>

          <p>
            Class Duration:
            40 Minutes
          </p>
        </div>

        <button
          onClick={startClass}
          className="bg-green-500 hover:bg-green-600 mt-8 px-8 py-4 rounded-xl text-xl"
        >
          Start Class
        </button>

        {attendanceOpen && (
          <div className="mt-8 bg-white p-4 rounded-xl inline-block">
            <QRCodeCanvas
              value={qrValue}
              size={220}
            />

            <p className="text-black text-center mt-2">
              Scan QR For Attendance
            </p>
          </div>
        )}

        <div className="mt-8">
          {attendanceOpen ? (
            <div className="bg-green-900 p-5 rounded-xl text-2xl">
              Attendance Open ✅
            </div>
          ) : classRunning ? (
            <div className="bg-yellow-900 p-5 rounded-xl text-2xl">
              Class Running Attendance Closed ⏳
            </div>
          ) : (
            <div className="bg-red-900 p-5 rounded-xl text-2xl">
              No Active Class ❌
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherPanel;