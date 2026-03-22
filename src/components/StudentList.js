import React from "react";

function StudentList({ students, markAttendance, deleteStudent }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Present</th>
            <th>Total</th>
            <th>%</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => {
            const percentage = s.total
              ? ((s.present / s.total) * 100).toFixed(1)
              : 0;

            return (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.present}</td>
                <td>{s.total}</td>
                <td
                  style={{
                    color: percentage < 75 ? "red" : "green",
                    fontWeight: "bold",
                  }}
                >
                  {percentage}%
                </td>

                <td>
                  <button onClick={() => markAttendance(s.id, "present")}>
                    ✔️
                  </button>
                  <button onClick={() => markAttendance(s.id, "absent")}>
                    ❌
                  </button>
                  <button onClick={() => deleteStudent(s.id)}>
                    🗑️
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;