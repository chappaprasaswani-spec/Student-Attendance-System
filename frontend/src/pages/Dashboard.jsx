import "../styles/dashboard.css";

export default function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>

      <div className="dashboard-grid">
        <div className="box">Total Students: 120</div>
        <div className="box">Present: 100</div>
        <div className="box">Absent: 20</div>
        <div className="box">Attendance %: 83%</div>
      </div>
    </div>
  );
}