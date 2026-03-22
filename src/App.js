import React, { useState, useEffect } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);

  // Load data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students"));
    if (saved) setStudents(saved);
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (name) => {
    setStudents([
      ...students,
      { id: Date.now(), name, present: 0, total: 0 },
    ]);
  };

  const markAttendance = (id, status) => {
    setStudents(
      students.map((s) =>
        s.id === id
          ? {
              ...s,
              total: s.total + 1,
              present: status === "present" ? s.present + 1 : s.present,
            }
          : s
      )
    );
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  return (
    <div className="app">
      <h1>📚 Attendance Tracker</h1>

      <AddStudent addStudent={addStudent} />

      <StudentList
        students={students}
        markAttendance={markAttendance}
        deleteStudent={deleteStudent}
      />
    </div>
  );
}

export default App;