import "../styles/attendance.css";

export default function Attendance() {
  return (
    <div className="attendance-container">
      <h1>Attendance</h1>

      <div className="attendance-box">
        <button className="present">Mark Present</button>
        <button className="absent">Mark Absent</button>
      </div>
    </div>
  );
}